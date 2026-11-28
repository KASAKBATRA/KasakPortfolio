package com.example.kasakportfolio.ui.components

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import com.example.kasakportfolio.ui.theme.AccentOrange
import com.example.kasakportfolio.ui.theme.AccentTeal
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin
import kotlin.math.sqrt

private data class LuminousNode(
    val peripheralX: Float,
    val peripheralY: Float,
    val gridX: Float,
    val gridY: Float,
    val orbitAngle: Float,
    val orbitRadius: Float,
    val phase: Float,
    val speed: Float,
    val colorType: Int,
    val radiusPx: Float
)

@Composable
fun AuditUniverseBackdrop(
    scrollProgress: Float,
    touchPoint: Offset? = null,
    modifier: Modifier = Modifier
) {
    val tealColor = AccentTeal
    val terracottaColor = AccentOrange
    val goldColor = Color(0xFFD99B4E)

    val infiniteTransition = rememberInfiniteTransition(label = "astrolabe_drift")
    val timePhase by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = (2f * PI).toFloat(),
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 20000, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "time_phase"
    )

    val nodes = remember {
        val count = 42
        val cols = 7
        List(count) { i ->
            val angle = (i.toFloat() / count) * (2f * PI.toFloat())
            val rx = 0.34f + (i % 3) * 0.06f
            val ry = 0.36f + (i % 4) * 0.05f
            val col = i % cols
            val row = i / cols
            LuminousNode(
                peripheralX = (0.5f + cos(angle) * rx).coerceIn(0.06f, 0.94f),
                peripheralY = (0.5f + sin(angle) * ry).coerceIn(0.06f, 0.94f),
                gridX = (col + 0.8f) / (cols + 0.6f),
                gridY = (row + 1f) / ((count / cols) + 2f),
                orbitAngle = angle,
                orbitRadius = 0.22f + (i % 5) * 0.045f,
                phase = i * 0.45f,
                speed = 0.5f + (i % 4) * 0.2f,
                colorType = i % 3,
                radiusPx = if (i % 4 == 0) 6.5f else 4.2f
            )
        }
    }

    Canvas(modifier = modifier.fillMaxSize()) {
        val w = size.width
        val h = size.height
        val t = scrollProgress.coerceIn(0f, 1f)

        // 1. Silky Topographic Harmonic Wave Lines
        val waveCount = 5
        val steps = 40
        for (wIdx in 0 until waveCount) {
            val baseY = h * (0.22f + wIdx * 0.15f)
            val wavePath = Path()
            for (s in 0..steps) {
                val ratio = s.toFloat() / steps
                val x = ratio * w
                val yOffset = sin(ratio * 6f + timePhase + wIdx * 0.9f + t * 4f) * 24f
                val y = baseY + yOffset
                if (s == 0) wavePath.moveTo(x, y) else wavePath.lineTo(x, y)
            }
            val waveColor = when (wIdx % 3) {
                0 -> terracottaColor.copy(alpha = 0.11f)
                1 -> tealColor.copy(alpha = 0.11f)
                else -> goldColor.copy(alpha = 0.12f)
            }
            drawPath(
                path = wavePath,
                color = waveColor,
                style = Stroke(width = 1.6f)
            )
        }

        // 2. Architectural 3D Astrolabe Gyroscope Rings (Right Periphery)
        val ringCenter = Offset(
            x = w * 0.80f,
            y = h * (0.22f + t * 0.35f)
        )
        rotate(degrees = t * 180f + (timePhase * 20f), pivot = ringCenter) {
            drawCircle(
                color = terracottaColor.copy(alpha = 0.16f),
                radius = w * 0.26f,
                center = ringCenter,
                style = Stroke(width = 1.6f)
            )
            drawCircle(
                color = tealColor.copy(alpha = 0.15f),
                radius = w * 0.18f,
                center = ringCenter,
                style = Stroke(width = 1.4f)
            )
            drawCircle(
                color = goldColor.copy(alpha = 0.16f),
                radius = w * 0.11f,
                center = ringCenter,
                style = Stroke(width = 1.2f)
            )
        }

        // Touch ripple halo when user interacts with the screen
        touchPoint?.let { tp ->
            drawCircle(
                color = terracottaColor.copy(alpha = 0.14f),
                radius = 120f + sin(timePhase * 3f) * 14f,
                center = tp,
                style = Stroke(width = 1.8f)
            )
            drawCircle(
                color = tealColor.copy(alpha = 0.12f),
                radius = 70f,
                center = tp,
                style = Stroke(width = 1.3f)
            )
        }

        // 3. Delicate Luminous Circular Constellation Nodes (No Dark or Grey Cubes!)
        nodes.forEach { n ->
            val floatX = cos(timePhase * n.speed + n.phase) * 10f
            val floatY = sin(timePhase * n.speed + n.phase) * 10f

            val orbitX = 0.5f + cos(n.orbitAngle + t * 3.2f + timePhase * 0.25f) * n.orbitRadius
            val orbitY = 0.5f + sin(n.orbitAngle + t * 3.2f + timePhase * 0.25f) * n.orbitRadius

            val baseX: Float
            val baseY: Float
            if (t < 0.35f) {
                val ease = (t / 0.35f).coerceIn(0f, 1f)
                baseX = (n.peripheralX + (n.gridX - n.peripheralX) * ease) * w + floatX
                baseY = (n.peripheralY + (n.gridY - n.peripheralY) * ease) * h + floatY
            } else if (t < 0.72f) {
                val ease = ((t - 0.35f) / 0.37f).coerceIn(0f, 1f)
                baseX = (n.gridX + (orbitX - n.gridX) * ease) * w + floatX
                baseY = (n.gridY + (orbitY - n.gridY) * ease) * h + floatY
            } else {
                val ease = ((t - 0.72f) / 0.28f).coerceIn(0f, 1f)
                baseX = (orbitX + (n.gridX - orbitX) * ease) * w + floatX
                baseY = (orbitY + (n.gridY - orbitY) * ease) * h + floatY
            }

            var finalX = baseX
            var finalY = baseY
            touchPoint?.let { tp ->
                val dx = baseX - tp.x
                val dy = baseY - tp.y
                val distSq = dx * dx + dy * dy
                val repelRadius = 160f
                if (distSq < repelRadius * repelRadius && distSq > 1f) {
                    val dist = sqrt(distSq)
                    val push = (1f - dist / repelRadius) * 44f
                    finalX += (dx / dist) * push
                    finalY += (dy / dist) * push
                }
            }

            val nodeColor = when (n.colorType) {
                0 -> terracottaColor
                1 -> tealColor
                else -> goldColor
            }

            drawCircle(
                color = nodeColor.copy(alpha = 0.32f),
                radius = n.radiusPx,
                center = Offset(finalX, finalY)
            )
            drawCircle(
                color = nodeColor.copy(alpha = 0.12f),
                radius = n.radiusPx * 2.1f,
                center = Offset(finalX, finalY)
            )
        }
    }
}
