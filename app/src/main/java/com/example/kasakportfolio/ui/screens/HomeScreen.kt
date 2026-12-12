package com.example.kasakportfolio.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.model.PortfolioDataSource
import com.example.kasakportfolio.ui.components.PortfolioScreen
import com.example.kasakportfolio.ui.theme.ElectricViolet
import com.example.kasakportfolio.ui.theme.HairlineUniverse
import com.example.kasakportfolio.ui.theme.IcyBlue
import com.example.kasakportfolio.ui.theme.MidnightBg
import com.example.kasakportfolio.ui.theme.NavyElevated
import com.example.kasakportfolio.ui.theme.ObsidianSurface
import com.example.kasakportfolio.ui.theme.SoftLavender
import com.example.kasakportfolio.ui.theme.SubtleCyan
import com.example.kasakportfolio.ui.theme.TextMutedUniverse
import com.example.kasakportfolio.ui.theme.TextPrimaryUniverse
import com.example.kasakportfolio.ui.theme.TextSecondaryUniverse
import kotlin.math.cos
import kotlin.math.sin

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun HomeScreen(
    onNavigate: (PortfolioScreen) -> Unit,
    onContactClick: () -> Unit,
    onOpenCampusHireDetail: () -> Unit = {},
    touchPoint: Offset? = null,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    var expandedExpIndex by remember { mutableIntStateOf(0) }
    var activeClusterIndex by remember { mutableIntStateOf(0) }
    var bookTilted by remember { mutableStateOf(false) }

    val infiniteTransition = rememberInfiniteTransition(label = "universe_orbit")
    val orbitAngle by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = 360f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 18000, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "orbit_angle"
    )

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(MidnightBg)
            .testTag("home_screen_content"),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 18.dp),
        verticalArrangement = Arrangement.spacedBy(26.dp)
    ) {
        // =====================================================================
        // 01 // CINEMATIC 3D HERO UNIVERSE
        // =====================================================================
        item {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(24.dp))
                    .background(
                        Brush.radialGradient(
                            colors = listOf(
                                ElectricViolet.copy(alpha = 0.22f),
                                ObsidianSurface,
                                MidnightBg
                            ),
                            radius = 700f
                        )
                    )
                    .border(1.dp, HairlineUniverse, RoundedCornerShape(24.dp))
                    .testTag("hero_card")
            ) {
                // Interactive 3D-style Orbital Sphere & Data Constellation Backdrop
                Canvas(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(220.dp)
                        .align(Alignment.TopEnd)
                ) {
                    val cx = size.width * 0.72f
                    val cy = size.height * 0.45f
                    val baseR = size.minDimension * 0.34f

                    // Atmospheric ambient glow
                    drawCircle(
                        brush = Brush.radialGradient(
                            colors = listOf(
                                ElectricViolet.copy(alpha = 0.35f),
                                IcyBlue.copy(alpha = 0.12f),
                                Color.Transparent
                            ),
                            center = Offset(cx, cy),
                            radius = baseR * 2.1f
                        ),
                        radius = baseR * 2.1f,
                        center = Offset(cx, cy)
                    )

                    // Sculpted core sphere
                    drawCircle(
                        brush = Brush.radialGradient(
                            colors = listOf(
                                SoftLavender.copy(alpha = 0.7f),
                                ElectricViolet.copy(alpha = 0.45f),
                                NavyElevated
                            ),
                            center = Offset(cx - baseR * 0.22f, cy - baseR * 0.22f),
                            radius = baseR * 0.9f
                        ),
                        radius = baseR * 0.72f,
                        center = Offset(cx, cy)
                    )

                    // 3 Orbital rings
                    drawCircle(
                        color = ElectricViolet.copy(alpha = 0.48f),
                        radius = baseR * 1.15f,
                        center = Offset(cx, cy),
                        style = Stroke(width = 1.4.dp.toPx())
                    )
                    drawCircle(
                        color = IcyBlue.copy(alpha = 0.32f),
                        radius = baseR * 1.5f,
                        center = Offset(cx, cy),
                        style = Stroke(width = 1.dp.toPx())
                    )

                    // Orbiting constellation nodes connected by fine beams
                    val nodes = (0 until 7).map { i ->
                        val rad = Math.toRadians((orbitAngle + i * 51.4).toDouble())
                        val r = if (i % 2 == 0) baseR * 1.15f else baseR * 1.5f
                        Offset(
                            x = cx + (cos(rad) * r).toFloat(),
                            y = cy + (sin(rad) * r * 0.72f).toFloat()
                        )
                    }
                    for (i in nodes.indices) {
                        val next = nodes[(i + 1) % nodes.size]
                        drawLine(
                            color = SoftLavender.copy(alpha = 0.25f),
                            start = nodes[i],
                            end = next,
                            strokeWidth = 1.dp.toPx()
                        )
                        drawCircle(
                            color = if (i % 2 == 0) IcyBlue else SoftLavender,
                            radius = 3.2.dp.toPx(),
                            center = nodes[i]
                        )
                    }
                }

                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(20.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(999.dp))
                            .background(Color.White.copy(alpha = 0.05f))
                            .border(1.dp, ElectricViolet.copy(alpha = 0.4f), RoundedCornerShape(999.dp))
                            .padding(horizontal = 12.dp, vertical = 5.dp)
                    ) {
                        Text(
                            text = "✦ YOUNG PROFESSIONAL · CAG OF INDIA",
                            fontFamily = FontFamily.Monospace,
                            fontSize = 10.sp,
                            fontWeight = FontWeight.SemiBold,
                            letterSpacing = 1.1.sp,
                            color = SoftLavender
                        )
                    }

                    Spacer(modifier = Modifier.height(16.dp))

                    Text(
                        text = "KASAK BATRA — AI & DATA SCIENCE",
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        letterSpacing = 1.6.sp,
                        color = IcyBlue
                    )

                    Spacer(modifier = Modifier.height(6.dp))

                    Text(
                        text = buildAnnotatedString {
                            append("Turning messy\n")
                            withStyle(SpanStyle(color = SoftLavender)) {
                                append("data into audit-\n")
                            }
                            append("ready insight.")
                        },
                        style = MaterialTheme.typography.headlineLarge.copy(
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 32.sp,
                            lineHeight = 36.sp,
                            letterSpacing = (-0.8).sp
                        ),
                        color = TextPrimaryUniverse
                    )

                    Spacer(modifier = Modifier.height(12.dp))

                    Text(
                        text = "AI & Data Science graduate (94.5% B.Tech aggregate), Young Professional in Data Analytics & Remote Audit at the Office of the Comptroller & Auditor General of India (CAG), scaling from 0 → 11,000+ public records audited, and published author of \"Hello AI\".",
                        style = MaterialTheme.typography.bodyMedium.copy(
                            lineHeight = 21.sp,
                            fontSize = 13.sp
                        ),
                        color = TextSecondaryUniverse
                    )

                    Spacer(modifier = Modifier.height(18.dp))

                    FlowRow(
                        horizontalArrangement = Arrangement.spacedBy(10.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .background(ElectricViolet)
                                .clickable { onNavigate(PortfolioScreen.PROJECTS) }
                                .padding(horizontal = 16.dp, vertical = 10.dp)
                                .testTag("btn_see_my_work")
                        ) {
                            Text(
                                text = "EXPLORE WORK ↘",
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.Bold,
                                fontSize = 11.sp,
                                color = Color.White
                            )
                        }

                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .background(Color.White.copy(alpha = 0.05f))
                                .border(1.dp, HairlineUniverse, RoundedCornerShape(999.dp))
                                .clickable { onContactClick() }
                                .padding(horizontal = 16.dp, vertical = 10.dp)
                                .testTag("btn_get_in_touch")
                        ) {
                            Text(
                                text = "GET IN TOUCH ↗",
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.SemiBold,
                                fontSize = 11.sp,
                                color = TextPrimaryUniverse
                            )
                        }

                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .border(1.dp, IcyBlue.copy(alpha = 0.4f), RoundedCornerShape(999.dp))
                                .clickable {
                                    val intent = Intent(
                                        Intent.ACTION_VIEW,
                                        Uri.parse("https://portfoliokasak.netlify.app/Kasak_Resume.pdf")
                                    )
                                    runCatching { context.startActivity(intent) }
                                }
                                .padding(horizontal = 14.dp, vertical = 10.dp)
                                .testTag("btn_download_resume")
                        ) {
                            Text(
                                text = "RESUME PDF",
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.SemiBold,
                                fontSize = 11.sp,
                                color = IcyBlue
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(18.dp))
                    HorizontalDivider(thickness = 1.dp, color = HairlineUniverse)
                    Spacer(modifier = Modifier.height(14.dp))

                    // 4 Metrics Strip
                    val metrics = listOf(
                        "94.5%" to "B.Tech AI & DS",
                        "GATE 2026" to "AI & DS Qualified",
                        "UGC NET" to "CS Applications",
                        "11,000+" to "Records Audited"
                    )
                    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        metrics.chunked(2).forEach { pair ->
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                pair.forEach { (value, label) ->
                                    Column(
                                        modifier = Modifier
                                            .weight(1f)
                                            .clip(RoundedCornerShape(12.dp))
                                            .background(Color.White.copy(alpha = 0.03f))
                                            .border(1.dp, HairlineUniverse, RoundedCornerShape(12.dp))
                                            .padding(12.dp)
                                    ) {
                                        Text(
                                            text = value,
                                            fontWeight = FontWeight.ExtraBold,
                                            fontSize = 18.sp,
                                            color = TextPrimaryUniverse
                                        )
                                        Text(
                                            text = label.uppercase(),
                                            fontFamily = FontFamily.Monospace,
                                            fontSize = 9.sp,
                                            color = TextMutedUniverse
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        // =====================================================================
        // 02 // EDITORIAL ABOUT MANIFESTO
        // =====================================================================
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                EditorialChapterHeader(
                    number = "01",
                    category = "Editorial Dossier",
                    title = "Where precision meets human intent."
                )

                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(20.dp))
                        .background(ObsidianSurface)
                        .border(1.dp, HairlineUniverse, RoundedCornerShape(20.dp))
                        .padding(18.dp)
                ) {
                    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text(
                            text = "\"AI isn't here to replace us — it's here to reveal the best in us. In a world where machines learn patterns, it's our imagination, values, and curiosity that shape the future.\"",
                            fontStyle = FontStyle.Italic,
                            fontSize = 14.sp,
                            lineHeight = 22.sp,
                            color = TextPrimaryUniverse
                        )
                        Text(
                            text = "— KASAK BATRA",
                            fontFamily = FontFamily.Monospace,
                            fontSize = 10.sp,
                            letterSpacing = 1.6.sp,
                            color = SoftLavender
                        )
                    }
                }
            }
        }

        // =====================================================================
        // 03 // INTERACTIVE GLOWING EXPERIENCE TIMELINE
        // =====================================================================
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                EditorialChapterHeader(
                    number = "02",
                    category = "Spatial Journey",
                    title = "Experience & Trajectory.",
                    actionLabel = "FULL TIMELINE →",
                    actionTag = "quick_nav_experience",
                    onActionClick = { onNavigate(PortfolioScreen.EXPERIENCE) }
                )

                PortfolioDataSource.workExperiences.forEachIndexed { idx, exp ->
                    val isExpanded = expandedExpIndex == idx
                    Row(modifier = Modifier.fillMaxWidth()) {
                        // Glowing vertical node rail
                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            modifier = Modifier.padding(top = 18.dp, end = 12.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(12.dp)
                                    .clip(CircleShape)
                                    .background(if (isExpanded) ElectricViolet else NavyElevated)
                                    .border(
                                        1.5.dp,
                                        if (isExpanded) SoftLavender else HairlineUniverse,
                                        CircleShape
                                    )
                            )
                            if (idx < PortfolioDataSource.workExperiences.lastIndex) {
                                Box(
                                    modifier = Modifier
                                        .width(1.5.dp)
                                        .height(if (isExpanded) 110.dp else 54.dp)
                                        .background(
                                            Brush.verticalGradient(
                                                listOf(ElectricViolet, IcyBlue.copy(alpha = 0.25f))
                                            )
                                        )
                                )
                            }
                        }

                        Column(
                            modifier = Modifier
                                .weight(1f)
                                .clip(RoundedCornerShape(18.dp))
                                .background(ObsidianSurface)
                                .border(
                                    1.dp,
                                    if (isExpanded) ElectricViolet.copy(alpha = 0.55f) else HairlineUniverse,
                                    RoundedCornerShape(18.dp)
                                )
                                .clickable { expandedExpIndex = if (isExpanded) -1 else idx }
                                .padding(16.dp)
                        ) {
                            Text(
                                text = exp.period.uppercase(),
                                fontFamily = FontFamily.Monospace,
                                fontSize = 10.sp,
                                color = IcyBlue
                            )
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = exp.title,
                                fontWeight = FontWeight.Bold,
                                fontSize = 17.sp,
                                color = TextPrimaryUniverse
                            )
                            Text(
                                text = exp.company,
                                fontSize = 12.sp,
                                color = TextSecondaryUniverse
                            )
                            AnimatedVisibility(visible = isExpanded) {
                                Column(modifier = Modifier.padding(top = 10.dp)) {
                                    exp.achievements.forEach { bullet ->
                                        Text(
                                            text = "• $bullet",
                                            fontSize = 12.sp,
                                            lineHeight = 18.sp,
                                            color = TextSecondaryUniverse,
                                            modifier = Modifier.padding(bottom = 4.dp)
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        // =====================================================================
        // 04 // SELECTED WORKS VISUAL SHOWCASE
        // =====================================================================
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                EditorialChapterHeader(
                    number = "03",
                    category = "Selected Works",
                    title = "Engineered Systems.",
                    actionLabel = "ALL PROJECTS →",
                    actionTag = "quick_nav_projects",
                    onActionClick = { onNavigate(PortfolioScreen.PROJECTS) }
                )

                PortfolioDataSource.projects.forEachIndexed { idx, project ->
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(20.dp))
                            .background(
                                Brush.linearGradient(
                                    listOf(ObsidianSurface, NavyElevated)
                                )
                            )
                            .border(
                                1.dp,
                                if (idx == 0) ElectricViolet.copy(alpha = 0.45f) else HairlineUniverse,
                                RoundedCornerShape(20.dp)
                            )
                            .clickable {
                                if (project.hasCaseStudy) onOpenCampusHireDetail()
                                else onNavigate(PortfolioScreen.PROJECTS)
                            }
                            .padding(18.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(
                                text = "CASE 0${idx + 1} · ${project.category.uppercase()}",
                                fontFamily = FontFamily.Monospace,
                                fontSize = 10.sp,
                                color = if (idx % 2 == 0) SoftLavender else IcyBlue
                            )
                            Text(
                                text = "INSPECT ↗",
                                fontFamily = FontFamily.Monospace,
                                fontSize = 10.sp,
                                color = IcyBlue
                            )
                        }
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            text = project.title,
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 20.sp,
                            color = TextPrimaryUniverse
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            text = project.description,
                            fontSize = 13.sp,
                            lineHeight = 19.sp,
                            color = TextSecondaryUniverse
                        )
                        Spacer(modifier = Modifier.height(10.dp))
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(6.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            project.tags.forEach { tag ->
                                Box(
                                    modifier = Modifier
                                        .clip(RoundedCornerShape(999.dp))
                                        .background(Color.White.copy(alpha = 0.05f))
                                        .border(1.dp, HairlineUniverse, RoundedCornerShape(999.dp))
                                        .padding(horizontal = 9.dp, vertical = 4.dp)
                                ) {
                                    Text(
                                        text = tag,
                                        fontFamily = FontFamily.Monospace,
                                        fontSize = 10.sp,
                                        color = TextSecondaryUniverse
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }

        // =====================================================================
        // 05 // INTERACTIVE TECH CONSTELLATION
        // =====================================================================
        item {
            val categories = PortfolioDataSource.skillCategories
            val currentCategory = categories.getOrElse(activeClusterIndex) { categories.first() }
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                EditorialChapterHeader(
                    number = "04",
                    category = "Tech Constellation",
                    title = "Connected Stack.",
                    actionLabel = "ALL SKILLS →",
                    actionTag = "quick_nav_skills",
                    onActionClick = { onNavigate(PortfolioScreen.SKILLS) }
                )

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    categories.forEachIndexed { idx, cat ->
                        val selected = idx == activeClusterIndex
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .background(if (selected) TextPrimaryUniverse else ObsidianSurface)
                                .border(1.dp, HairlineUniverse, RoundedCornerShape(999.dp))
                                .clickable { activeClusterIndex = idx }
                                .padding(horizontal = 12.dp, vertical = 6.dp)
                        ) {
                            Text(
                                text = cat.title.uppercase(),
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.SemiBold,
                                fontSize = 10.sp,
                                color = if (selected) MidnightBg else TextSecondaryUniverse
                            )
                        }
                    }
                }

                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(20.dp))
                        .background(ObsidianSurface)
                        .border(1.dp, ElectricViolet.copy(alpha = 0.3f), RoundedCornerShape(20.dp))
                        .padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        text = "ORBITAL CLUSTER // ${currentCategory.title.uppercase()}",
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        color = SoftLavender
                    )
                    FlowRow(
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        currentCategory.skills.forEach { skill ->
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(10.dp))
                                    .background(NavyElevated)
                                    .border(1.dp, HairlineUniverse, RoundedCornerShape(10.dp))
                                    .padding(horizontal = 10.dp, vertical = 7.dp)
                            ) {
                                Text(
                                    text = skill.name,
                                    fontFamily = FontFamily.Monospace,
                                    fontSize = 11.sp,
                                    color = TextPrimaryUniverse
                                )
                            }
                        }
                    }
                }
            }
        }

        // =====================================================================
        // 06 // 3D BOOK SHOWCASE ("HELLO AI") & RESEARCH PAPERS
        // =====================================================================
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                EditorialChapterHeader(
                    number = "05",
                    category = "Authorship & Research",
                    title = "Published Book & Papers."
                )

                PortfolioDataSource.milestones.forEachIndexed { idx, milestone ->
                    if (idx == 0) {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .graphicsLayer {
                                    rotationY = if (bookTilted) 6f else -4f
                                }
                                .clip(RoundedCornerShape(20.dp))
                                .background(
                                    Brush.linearGradient(
                                        listOf(NavyElevated, ObsidianSurface)
                                    )
                                )
                                .border(1.2.dp, ElectricViolet.copy(alpha = 0.55f), RoundedCornerShape(20.dp))
                                .clickable { bookTilted = !bookTilted }
                                .padding(18.dp)
                                .testTag("milestone_card_${milestone.id}")
                        ) {
                            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Text(
                                        text = "ELIVA PRESS · AUTHORED BOOK",
                                        fontFamily = FontFamily.Monospace,
                                        fontSize = 10.sp,
                                        color = SoftLavender
                                    )
                                    Text(
                                        text = "ISBN 9999331718",
                                        fontFamily = FontFamily.Monospace,
                                        fontSize = 10.sp,
                                        color = SubtleCyan
                                    )
                                }
                                Text(
                                    text = "Hello AI: A Friendly Introduction to Machine Learning",
                                    fontWeight = FontWeight.ExtraBold,
                                    fontSize = 19.sp,
                                    color = TextPrimaryUniverse
                                )
                                Text(
                                    text = milestone.caption,
                                    fontSize = 12.sp,
                                    lineHeight = 18.sp,
                                    color = TextSecondaryUniverse
                                )
                            }
                        }
                    } else {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(16.dp))
                                .background(ObsidianSurface)
                                .border(1.dp, HairlineUniverse, RoundedCornerShape(16.dp))
                                .padding(14.dp)
                                .testTag("milestone_card_${milestone.id}")
                        ) {
                            Text(
                                text = milestone.tags.joinToString(" · ").uppercase(),
                                fontFamily = FontFamily.Monospace,
                                fontSize = 9.sp,
                                color = IcyBlue
                            )
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = milestone.highlight,
                                fontWeight = FontWeight.Bold,
                                fontSize = 15.sp,
                                color = TextPrimaryUniverse
                            )
                        }
                    }
                }
            }
        }

        // =====================================================================
        // 07 // DRAMATIC CLOSING TRANSMISSION
        // =====================================================================
        item {
            val email = "arorakasak2005@gmail.com"
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(24.dp))
                    .background(
                        Brush.verticalGradient(
                            listOf(ObsidianSurface, ElectricViolet.copy(alpha = 0.18f))
                        )
                    )
                    .border(1.dp, ElectricViolet.copy(alpha = 0.4f), RoundedCornerShape(24.dp))
                    .padding(22.dp)
            ) {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text(
                        text = "07 // CLOSING TRANSMISSION",
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        letterSpacing = 1.6.sp,
                        color = SoftLavender
                    )
                    Text(
                        text = "Let's turn messy data into audit-ready insight.",
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 24.sp,
                        lineHeight = 28.sp,
                        color = TextPrimaryUniverse
                    )
                    Text(
                        text = email,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        fontSize = 14.sp,
                        color = IcyBlue,
                        modifier = Modifier.clickable {
                            val intent = Intent(Intent.ACTION_SENDTO).apply {
                                data = Uri.parse("mailto:$email")
                            }
                            runCatching { context.startActivity(intent) }
                        }
                    )
                    Text(
                        text = "Prepared by Kasak Batra · 2026 · New Delhi, India",
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        color = TextMutedUniverse
                    )
                }
            }
        }
    }
}

@Composable
fun EditorialChapterHeader(
    number: String = "01",
    category: String = "",
    title: String = "",
    stageLabel: String? = null,
    italicAccent: String? = null,
    actionLabel: String? = null,
    actionTag: String? = null,
    onActionClick: (() -> Unit)? = null
) {
    val displayCategory = stageLabel ?: category
    val displayTitle = if (!italicAccent.isNullOrBlank()) "$title $italicAccent" else title
    Column(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "$number // ${displayCategory.uppercase()}",
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.SemiBold,
                fontSize = 10.sp,
                letterSpacing = 1.4.sp,
                color = SoftLavender
            )

            if (actionLabel != null && onActionClick != null) {
                Text(
                    text = actionLabel,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    fontSize = 10.sp,
                    color = IcyBlue,
                    modifier = Modifier
                        .clickable { onActionClick() }
                        .then(if (actionTag != null) Modifier.testTag(actionTag) else Modifier)
                )
            }
        }

        Spacer(modifier = Modifier.height(4.dp))

        Text(
            text = displayTitle,
            style = MaterialTheme.typography.headlineSmall.copy(
                fontWeight = FontWeight.Bold
            ),
            color = TextPrimaryUniverse
        )

        Spacer(modifier = Modifier.height(6.dp))
        HorizontalDivider(thickness = 1.dp, color = HairlineUniverse)
    }
}

@Composable
fun SectionHeader(
    title: String,
    subtitle: String,
    actionLabel: String? = null,
    actionTag: String? = null,
    onActionClick: (() -> Unit)? = null
) {
    EditorialChapterHeader(
        number = "00",
        category = subtitle,
        title = title,
        actionLabel = actionLabel,
        actionTag = actionTag,
        onActionClick = onActionClick
    )
}
