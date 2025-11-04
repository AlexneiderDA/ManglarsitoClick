package com.example.myapplication

import android.os.Bundle
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebSettings
import androidx.appcompat.app.AppCompatActivity
import android.app.Activity
import android.webkit.JavascriptInterface

class MainActivity : AppCompatActivity() {
    private lateinit var webView: WebView //import el componente

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        setContentView(R.layout.activity_main)
        webView = findViewById(R.id.webview)

        webView.webViewClient = WebViewClient()

        // Habilita JavaScript si tu HTML lo necesita
        val webSettings: WebSettings = webView.settings
        webSettings.javaScriptEnabled = true

        webView.addJavascriptInterface(WebAppInterface(this), "Android")



        webView.loadUrl("file:///android_asset/mi-sitio/indexResponsive.html")
    }


}


class WebAppInterface(private val mContext: Activity) {

    // Esta es la función que JavaScript llamará.
    // Debe tener la anotación @JavascriptInterface
    @JavascriptInterface
    fun exitApp() {
        // Cierra la Activity actual y, por lo tanto, la aplicación.
        mContext.finish()
    }
}
