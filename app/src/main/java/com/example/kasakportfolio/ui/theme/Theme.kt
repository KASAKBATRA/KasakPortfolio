package com.example.kasakportfolio.ui.theme

import android.app.Activity
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

private val DigitalUniverseColorScheme = darkColorScheme(
    primary = ElectricViolet,
    onPrimary = Color.White,
    primaryContainer = NavyElevated,
    onPrimaryContainer = SoftLavender,
    secondary = IcyBlue,
    onSecondary = MidnightBg,
    secondaryContainer = ObsidianSurface,
    onSecondaryContainer = IcyBlue,
    tertiary = SubtleCyan,
    onTertiary = MidnightBg,
    background = MidnightBg,
    onBackground = TextPrimaryUniverse,
    surface = ObsidianSurface,
    onSurface = TextPrimaryUniverse,
    surfaceVariant = NavyElevated,
    onSurfaceVariant = TextSecondaryUniverse,
    outline = HairlineUniverse
)

@Composable
fun KasakPortfolioTheme(
    content: @Composable () -> Unit
) {
    val colorScheme = DigitalUniverseColorScheme
    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            window.statusBarColor = MidnightBg.toArgb()
            window.navigationBarColor = MidnightBg.toArgb()
            WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = false
        }
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
