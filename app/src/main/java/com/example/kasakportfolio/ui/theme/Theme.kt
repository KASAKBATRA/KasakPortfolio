package com.example.kasakportfolio.ui.theme

import android.app.Activity
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

private val EditorialAlabasterColorScheme = lightColorScheme(
    primary = AccentOrange,
    onPrimary = Color.White,
    primaryContainer = SurfaceSand,
    onPrimaryContainer = TextInk,
    secondary = AccentTeal,
    onSecondary = Color.White,
    secondaryContainer = SurfaceCream,
    onSecondaryContainer = AccentTeal,
    tertiary = AccentOrange,
    onTertiary = Color.White,
    background = CanvasAlabaster,
    onBackground = TextInk,
    surface = SurfaceCream,
    onSurface = TextInk,
    surfaceVariant = SurfaceSand,
    onSurfaceVariant = TextMuted,
    outline = HairlineSand
)

@Composable
fun KasakPortfolioTheme(
    content: @Composable () -> Unit
) {
    val colorScheme = EditorialAlabasterColorScheme
    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            window.statusBarColor = CanvasAlabaster.toArgb()
            window.navigationBarColor = CanvasAlabaster.toArgb()
            WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = true
        }
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
