package com.example.kasakportfolio.ui.theme

import androidx.compose.ui.graphics.Color

// Audit Ledger Working Paper Palette
// Background: paper #F4F1EA with a faint dotted grid
// Ink text: #111827
// Oxblood accent: #7A1F2B (links, section numbers, key lines)
// Signal yellow: #F2E205 (used only for 2-3 highlights: hover, VERIFIED stamp, one outlier bar in Fig. 1)
val CanvasAlabaster = Color(0xFFF4F1EA)
val SurfaceCream = Color(0xFFEBE7DD)
val SurfaceSand = Color(0xFFE3DDD1)
val HairlineSand = Color(0xFFC7C1B4)

val AccentOrange = Color(0xFF7A1F2B) // Oxblood Accent (#7A1F2B)
val AccentOrangeHover = Color(0xFF5D1620)
val AccentOrangeMuted = Color(0x227A1F2B)
val AccentMustard = Color(0xFFF2E205) // Signal Yellow (#F2E205)
val AccentTeal = Color(0xFFF2E205)
val AccentTealMuted = Color(0x33F2E205)

val TextInk = Color(0xFF111827) // Ink Text (#111827)
val TextMuted = Color(0xFF4B5563)
val TextLabelMuted = Color(0xFF6B7280)
val TextFaint = Color(0xFF6B7280)

val StatusGreen = Color(0xFF111827)
val StatusAmber = Color(0xFFF2E205)

// Legacy symbol aliases mapped to the Audit Ledger palette
val CanvasDark = CanvasAlabaster
val SurfaceDark = CanvasAlabaster
val SurfaceElevatedDark = SurfaceCream
val HairlineDark = HairlineSand

val Slate950 = CanvasAlabaster
val Slate900 = CanvasAlabaster
val Slate800 = SurfaceCream
val Slate700 = SurfaceSand
val Slate600 = HairlineSand
val Slate400 = TextMuted
val Slate300 = TextMuted
val Slate200 = TextInk
val Slate100 = TextInk

val PrimaryBlue = AccentOrange
val PrimaryBlueLight = AccentOrangeHover
val PrimaryBlueDark = AccentOrange

val AccentCyan = AccentMustard
val AccentCyanLight = AccentMustard
val AccentPurple = AccentOrange
val AccentPurpleLight = AccentOrangeHover
val AccentPink = AccentOrange
val AccentPinkLight = AccentOrangeHover
val AccentGreen = StatusGreen
val AccentYellow = AccentMustard

val CardBackground = CanvasAlabaster
val CardBorder = HairlineSand
val GlassBackground = CanvasAlabaster
