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
import androidx.compose.ui.geometry.Size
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
import kotlin.random.Random

private data class ParticleSeed(
    val chaosX: Float,
    val chaosY: Float,
    val gridX: Float,
    val gridY: Float,
    val orbitAngle: Float,
    val orbitRadius: Float,
    val phase: Float,
    val driftSpeed: Float,
    val isAnomaly: Boolean,
    val isValidated: Boolean,
    val sizeDp: Float
)

@Composable
fun AuditUniverseBackdrop(
    scrollProgress: Float,
    touchPoint: Offset? = null,
    modifier: Modifier = Modifier
) {
    val tealColor = AccentTeal
    val terracottaColor = AccentOrange
    val sageColor = Color(0xFF6B7F75)
    val sandStoneColor = Color(0xFFC4B7A3)

    val infiniteTransition = rememberInfiniteTransition(label = "universe_drift")
    val timePhase by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = (2f * PI).toFloat(),
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 18000, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "time_phase"
    )

    val particles = remember {
        val rng = Random(42)
        val count = 135
        val cols = 9
        List(count) { i ->
            val col = i % cols
            val row = i / cols
            ParticleSeed(
                chaosX = rng.nextFloat(),
                chaosY = rng.nextFloat(),
                gridX = (col + 0.8f) / (cols + 0.6f),
                gridY = (row + 1f) / ((count / cols) + 2f),
                orbitAngle = (i.toFloat() / count) * (2f * PI.toFloat()) * 3f,
                orbitRadius = 0.14f + (i % 6) * 0.058f,
                phase = rng.nextFloat() * (2f * PI.toFloat()),
                driftSpeed = 0.6f + rng.nextFloat() * 0.8f,
                isAnomaly = i % 10 == 0,
                isValidated = i % 3 == 0,
                sizeDp = if (i % 10 == 0) 11f else if (i % 3 == 0) 7.5f else 5.5f
            )
        }
    }

    Canvas(modifier = modifier.fillMaxSize()) {
        val w = size.width
        val h = size.height
        val t = scrollProgress.coerceIn(0f, 1f)

        // Architectural background dot matrix grid
        val gridStep = 72f
        val colsCount = (w / gridStep).toInt()
        val rowsCount = (h / gridStep).toInt()
        for (gx in 1..colsCount) {
            for (gy in 1..rowsCount) {
                drawCircle(
                    color = sandStoneColor.copy(alpha = 0.28f),
                    radius = 1.6f,
                    center = Offset(gx * gridStep, gy * gridStep)
                )
            }
        }

        // Interactive 3D Geometric Gyroscope Rings in Upper-Right & Lower-Left Depth
        val ringCenter = Offset(
            x = w * (0.78f - sin(t * PI.toFloat()) * 0.18f),
            y = h * (0.20f + t * 0.45f)
        )
        rotate(degrees = t * 220f + (timePhase * 18f), pivot = ringCenter) {
            drawCircle(
                color = terracottaColor.copy(alpha = 0.18f),
                radius = w * 0.30f,
                center = ringCenter,
                style = Stroke(width = 1.8f)
            )
            drawCircle(
                color = tealColor.copy(alpha = 0.16f),
                radius = w * 0.21f,
                center = ringCenter,
                style = Stroke(width = 1.5f)
            )
            // Inner geometric diamond wireframe
            val r = w * 0.14f
            val diamondPath = Path().apply {
                moveTo(ringCenter.x, ringCenter.y - r)
                lineTo(ringCenter.x + r, ringCenter.y)
                lineTo(ringCenter.x, ringCenter.y + r)
                lineTo(ringCenter.x - r, ringCenter.y)
                close()
            }
            drawPath(
                path = diamondPath,
                color = terracottaColor.copy(alpha = 0.15f),
                style = Stroke(width = 1.5f)
            )
        }

        // Touch ripple halo when user interacts with the screen
        touchPoint?.let { tp ->
            drawCircle(
                color = terracottaColor.copy(alpha = 0.12f),
                radius = 140f + sin(timePhase * 3f) * 18f,
                center = tp,
                style = Stroke(width = 2f)
            )
            drawCircle(
                color = tealColor.copy(alpha = 0.10f),
                radius = 85f,
                center = tp,
                style = Stroke(width = 1.5f)
            )
        }

        // Interpolate each 3D cube across the narrative scroll stages + live ambient float + touch repulsion
        particles.forEachIndexed { idx, p ->
            val baseX: Float
            val baseY: Float
            val alpha: Float
            val color: Color

            val floatOffsetX = cos(timePhase * p.driftSpeed + p.phase) * 14f
            val floatOffsetY = sin(timePhase * p.driftSpeed + p.phase) * 14f

            val orbitX = 0.5f + cos(p.orbitAngle + t * 4f + timePhase * 0.3f) * p.orbitRadius
            val orbitY = 0.5f + sin(p.orbitAngle + t * 4f + timePhase * 0.3f) * p.orbitRadius * (w / h.coerceAtLeast(1f))

            if (t < 0.32f) {
                // Stage 0 -> Stage 1: Chaos Cloud to Validated Ledger Grid
                val localT = (t / 0.32f).coerceIn(0f, 1f)
                val ease = localT * localT * (3f - 2f * localT)
                baseX = (p.chaosX + (p.gridX - p.chaosX) * ease) * w + floatOffsetX * (1f - ease * 0.6f)
                baseY = (p.chaosY + (p.gridY - p.chaosY) * ease) * h + floatOffsetY * (1f - ease * 0.6f)
                color = when {
                    p.isAnomaly -> terracottaColor
                    p.isValidated -> tealColor
                    else -> sageColor
                }
                alpha = if (p.isAnomaly) 0.42f else 0.24f
            } else if (t < 0.68f) {
                // Stage 1 -> Stage 2 & 3: Validated Grid to Anomaly Wave & Orbital Constellation
                val localT = ((t - 0.32f) / 0.36f).coerceIn(0f, 1f)
                val ease = localT * localT * (3f - 2f * localT)
                baseX = (p.gridX + (orbitX - p.gridX) * ease) * w + floatOffsetX * 0.5f
                baseY = (p.gridY + (orbitY - p.gridY) * ease) * h + floatOffsetY * 0.5f
                color = when {
                    p.isAnomaly -> terracottaColor
                    p.isValidated -> tealColor
                    else -> sageColor
                }
                alpha = if (p.isAnomaly) 0.50f else 0.26f
            } else {
                // Stage 3 -> Stage 4: Constellation to Clean Audit-Ready Horizon
                val localT = ((t - 0.68f) / 0.32f).coerceIn(0f, 1f)
                val ease = localT * localT * (3f - 2f * localT)
                baseX = (orbitX + (p.gridX - orbitX) * ease) * w + floatOffsetX * 0.3f
                baseY = (orbitY + (p.gridY - orbitY) * ease) * h + floatOffsetY * 0.3f
                color = if (idx % 2 == 0) tealColor else terracottaColor
                alpha = 0.28f
            }

            // Apply interactive touch/pointer repulsion nudge
            var finalX = baseX
            var finalY = baseY
            touchPoint?.let { tp ->
                val dx = baseX - tp.x
                val dy = baseY - tp.y
                val distSq = dx * dx + dy * dy
                val repelRadius = 180f
                if (distSq < repelRadius * repelRadius && distSq > 1f) {
                    val dist = sqrt(distSq)
                    val force = (1f - dist / repelRadius) * 52f
                    finalX += (dx / dist) * force
                    finalY += (dy / dist) * force
                }
            }

            rotate(
                degrees = (idx * 19f) + t * 240f + (timePhase * 25f),
                pivot = Offset(finalX, finalY)
            ) {
                drawRect(
                    color = color.copy(alpha = alpha),
                    topLeft = Offset(finalX - p.sizeDp / 2f, finalY - p.sizeDp / 2f),
                    size = Size(p.sizeDp, p.sizeDp)
                )
                if (p.isAnomaly) {
                    drawRect(
                        color = terracottaColor.copy(alpha = alpha * 0.6f),
                        topLeft = Offset(finalX - p.sizeDp * 0.8f, finalY - p.sizeDp * 0.8f),
                        size = Size(p.sizeDp * 1.6f, p.sizeDp * 1.6f),
                        style = Stroke(width = 1.2f)
                    )
                }
            }
        }
    }
}
