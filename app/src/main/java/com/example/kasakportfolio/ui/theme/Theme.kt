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

private val PortfolioColorScheme = lightColorScheme(
    primary = ForestGreen,
    onPrimary = OffWhiteCanvas,
    primaryContainer = ForestArch,
    onPrimaryContainer = OffWhiteCanvas,
    secondary = CrimsonAccent,
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFF6E7EC),
    onSecondaryContainer = CrimsonAccent,
    tertiary = CrimsonAccent,
    onTertiary = Color.White,
    background = OffWhiteCanvas,
    onBackground = InkPrimary,
    surface = SurfaceWhite,
    onSurface = InkPrimary,
    surfaceVariant = Color(0xFFE7E9E5),
    onSurfaceVariant = InkSecondary,
    outline = HairlineLight
)

@Composable
fun KasakPortfolioTheme(
    content: @Composable () -> Unit
) {
    val colorScheme = PortfolioColorScheme
    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            window.statusBarColor = ForestGreen.toArgb()
            window.navigationBarColor = ForestGreen.toArgb()
            WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = false
        }
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
