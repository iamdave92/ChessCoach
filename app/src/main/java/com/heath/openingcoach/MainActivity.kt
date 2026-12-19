package com.heath.openingcoach

import android.app.Activity
import android.os.Bundle
import android.content.Intent
import android.net.Uri
import android.webkit.*
import android.widget.Toast

class MainActivity : Activity() {
    private lateinit var view: WebView
    private var picker: ValueCallback<Array<Uri>>? = null
    private var pending: String? = null
    private val origin = "https://appassets.androidplatform.net/"
    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        window.statusBarColor = 0xff111613.toInt()
        window.navigationBarColor = window.statusBarColor
        view = WebView(this)
        view.setBackgroundColor(window.statusBarColor)
        setContentView(view)
        with(view.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = false
            allowContentAccess = false
            blockNetworkLoads = false
        }
        val files = assets.list("")!!.toSet()
        view.webViewClient = object: WebViewClient() {
            override fun shouldOverrideUrlLoading(v: WebView, req: WebResourceRequest) = true
            override fun shouldInterceptRequest(v: WebView, req: WebResourceRequest): WebResourceResponse? {
                val remote = req.url
                if (remote.scheme == "https" && remote.port == -1 &&
                    remote.host in setOf("api.chess.com", "firestore.googleapis.com", "identitytoolkit.googleapis.com", "securetoken.googleapis.com")) return null
                val name = req.url.toString().removePrefix(origin)
                if (req.url.toString() != origin + name || name !in files) return WebResourceResponse("text/plain","UTF-8",null)
                val type = when(name.substringAfterLast('.')) {
                    "js" -> "application/javascript"
                    "css" -> "text/css"
                    "html" -> "text/html"
                    else -> "text/plain"
                }
                return WebResourceResponse(type,"UTF-8",assets.open(name))
            }
        }
        view.webChromeClient = object: WebChromeClient() {
            override fun onShowFileChooser(v: WebView, cb: ValueCallback<Array<Uri>>, params: FileChooserParams): Boolean {
                picker?.onReceiveValue(null)
                picker = cb
                try {
                    startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = "*/*"
                    },1)
                } catch(e: Exception) { picker=null; cb.onReceiveValue(null) }
                return true
            }
        }
        view.addJavascriptInterface(object {
            @JavascriptInterface fun backup(json: String) {
                runOnUiThread {
                    if (pending == null && json.length <= 6000000) {
                        pending=json
                        try {
                            startActivityForResult(Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
                                addCategory(Intent.CATEGORY_OPENABLE)
                                type="application/json"
                                putExtra(Intent.EXTRA_TITLE,"OpeningCoach.json")
                            },2)
                        } catch(e: Exception) { pending=null; notifyUser("No file picker available") }
                    }
                }
            }
        },"Device")
        view.loadUrl(origin+"index.html")
    }
    private fun notifyUser(s: String) = Toast.makeText(this,s,Toast.LENGTH_LONG).show()
    override fun onActivityResult(code: Int,result: Int,data: Intent?) {
        super.onActivityResult(code,result,data)
        val uri = data?.data?.takeIf { result==RESULT_OK && it.scheme=="content" }
        if(code==1) {
            picker?.onReceiveValue(uri?.let { arrayOf(it) })
            picker=null
        }
        if(code==2) {
            val json=pending
            pending=null
            if (json!=null && uri!=null) Thread {
                val message=try {
                    contentResolver.openOutputStream(uri,"wt")!!.bufferedWriter().use{it.write(json)}
                    "Backup saved"
                } catch(e: Exception) { "Could not save backup" }
                runOnUiThread { notifyUser(message) }
            }.start()
        }
    }
    @Suppress("DEPRECATION")
    override fun onBackPressed() {
        view.evaluateJavascript("window.backApp ? backApp() : false") {
            if(it!="true") moveTaskToBack(true)
        }
    }
}
