package com.example.kasakportfolio.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import com.example.kasakportfolio.ui.theme.CanvasAlabaster

@Composable
fun AuditUniverseBackdrop(
    scrollProgress: Float,
    touchPoint: Offset? = null,
    modifier: Modifier = Modifier
) {
    // Editorial Research Journal: Clean warm cream paper (#F3EDE2) with no floating blobs or particles
    Box(
        modifier = modifier
            .fillMaxSize()
            .background(CanvasAlabaster)
    )
}
