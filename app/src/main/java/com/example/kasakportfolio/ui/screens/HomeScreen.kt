package com.example.kasakportfolio.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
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
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.model.PortfolioDataSource
import com.example.kasakportfolio.ui.components.PortfolioScreen

private val FigmaBlue = Color(0xFF0D99FF)
private val FigmaPurple = Color(0xFF9747FF)
private val FigmaGreen = Color(0xFF14AE5C)
private val FigmaCoral = Color(0xFFF24822)
private val FigmaToolbarDark = Color(0xFF1E1E1E)

private data class PersonaOption(
    val id: String,
    val badge: String,
    val cursorText: String,
    val callout: String,
    val color: Color
)

private val PERSONA_OPTIONS = listOf(
    PersonaOption(
        id = "recruiter",
        badge = "RECRUITER",
        cursorText = "↖ Recruiter checking GATE 2026 & 94.5% B.Tech",
        callout = "Recruiter Perspective: 94.5% B.Tech (AI & DS, GGSIPU) · Qualified GATE 2026 (DA) & UGC NET (CS) · Young Professional at CAG of India.",
        color = FigmaCoral
    ),
    PersonaOption(
        id = "auditor",
        badge = "AUDIT LEAD",
        cursorText = "↖ Audit Lead checking CAG & KNIME numbers",
        callout = "Audit Lead Perspective: 11,200+ NREGA & GeM public records reconciled via KNIME, Python & SQL remote-audit pipelines with AWS S3.",
        color = FigmaBlue
    ),
    PersonaOption(
        id = "researcher",
        badge = "RESEARCHER",
        cursorText = "↖ Researcher reading 'Hello AI' & 3 papers",
        callout = "Researcher Perspective: Sole author of 'Hello AI' (Eliva Press, ISBN 9999331718) + 3 peer-reviewed papers in IJEDR, IJPREMS & NCBISF'24.",
        color = FigmaPurple
    ),
    PersonaOption(
        id = "developer",
        badge = "DEVELOPER",
        cursorText = "↖ Developer inspecting Python, SQL & GIS code",
        callout = "Developer Perspective: Full-stack data pipelines in Python (Pandas, Scikit-Learn, GeoPandas), SQL (CTEs, Window Functions), KNIME & Power BI.",
        color = FigmaGreen
    )
)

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
    val isDark = MaterialTheme.colorScheme.background.red < 0.2f

    var selectedPersonaId by remember { mutableStateOf("all") }
    var activeCaseStudySlide by remember { mutableIntStateOf(0) }
    var bookFlipped by remember { mutableStateOf(false) }

    val activePersona = PERSONA_OPTIONS.find { it.id == selectedPersonaId }
    val dotColor = if (isDark) Color.White.copy(alpha = 0.08f) else Color(0xFF1E1E1E).copy(alpha = 0.10f)

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .drawBehind {
                val step = 20.dp.toPx()
                var x = step / 2f
                while (x < size.width) {
                    var y = step / 2f
                    while (y < size.height) {
                        drawCircle(
                            color = dotColor,
                            radius = 1.1.dp.toPx(),
                            center = Offset(x, y)
                        )
                        y += step
                    }
                    x += step
                }
            }
            .testTag("home_screen_content"),
        contentPadding = PaddingValues(horizontal = 14.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp)
    ) {
        // =====================================================================
        // FRAME 01 // HERO_SECTION (Dhiraj Chouhan's Figma Selection Box)
        // =====================================================================
        item {
            Column(modifier = Modifier.fillMaxWidth()) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(bottom = 4.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            text = "Frame 01 // Hero_Section",
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            fontSize = 10.sp,
                            color = FigmaBlue
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(3.dp))
                                .background(FigmaBlue.copy(alpha = 0.12f))
                                .padding(horizontal = 5.dp, vertical = 1.dp)
                        ) {
                            Text(
                                text = "Auto-Layout",
                                fontFamily = FontFamily.Monospace,
                                fontSize = 9.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = FigmaBlue
                            )
                        }
                    }
                    Text(
                        text = "X: 0  Y: 0  W: 1120",
                        fontFamily = FontFamily.Monospace,
                        fontSize = 9.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }

                FigmaSelectionArtboard(
                    borderColor = FigmaBlue,
                    dimensionLabel = "1120 × Hug",
                    modifier = Modifier.testTag("hero_card")
                ) {
                    Column(modifier = Modifier.fillMaxWidth()) {
                        // Top Row: Multilingual Greeting + Kasak Live Cursor Pill
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Box(
                                modifier = Modifier
                                    .weight(1f, fill = false)
                                    .clip(RoundedCornerShape(999.dp))
                                    .background(MaterialTheme.colorScheme.background)
                                    .border(
                                        1.dp,
                                        MaterialTheme.colorScheme.outline.copy(alpha = 0.5f),
                                        RoundedCornerShape(999.dp)
                                    )
                                    .padding(horizontal = 10.dp, vertical = 4.dp)
                            ) {
                                Text(
                                    text = "👋 Hello, Hola, 你好, سلام, नमस्कार! I'm Kasak Batra",
                                    fontFamily = FontFamily.Monospace,
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.SemiBold,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                            }

                            Spacer(modifier = Modifier.width(6.dp))

                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(4.dp))
                                    .background(FigmaBlue)
                                    .padding(horizontal = 7.dp, vertical = 3.dp)
                            ) {
                                Text(
                                    text = "↖ Kasak · Live",
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 9.sp,
                                    color = Color.White
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(14.dp))

                        // Main Headline (Dhiraj Chouhan's 0 -> 11,000+ scaling statement)
                        Text(
                            text = buildAnnotatedString {
                                append("Turning messy data into ")
                                withStyle(
                                    SpanStyle(
                                        color = FigmaBlue,
                                        background = FigmaBlue.copy(alpha = 0.10f)
                                    )
                                ) {
                                    append("audit-ready insight")
                                }
                                append(" — scaling from 0 → 11,000+ public records audited at ")
                                withStyle(SpanStyle(color = FigmaPurple)) {
                                    append("CAG of India.")
                                }
                            },
                            style = MaterialTheme.typography.headlineMedium.copy(
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 24.sp,
                                lineHeight = 30.sp,
                                letterSpacing = (-0.6).sp
                            ),
                            color = MaterialTheme.colorScheme.onSurface
                        )

                        Spacer(modifier = Modifier.height(10.dp))

                        Text(
                            text = "AI & Data Science graduate (94.5% aggregate, GGSIPU), Young Professional in Data Analytics & Remote Audit at the Office of the Comptroller & Auditor General of India, and published book author of \"Hello AI\" (Eliva Press, ISBN 9999331718).",
                            style = MaterialTheme.typography.bodyMedium.copy(
                                lineHeight = 20.sp,
                                fontSize = 13.sp
                            ),
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )

                        Spacer(modifier = Modifier.height(14.dp))

                        // Interactive Multiplayer Cursor Pointers (Clickable)
                        Text(
                            text = "MULTIPLAYER CURSORS ON THIS ARTBOARD (TAP TO INSPECT):",
                            fontFamily = FontFamily.Monospace,
                            fontSize = 9.sp,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )

                        Spacer(modifier = Modifier.height(6.dp))

                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .horizontalScroll(rememberScrollState()),
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            PERSONA_OPTIONS.forEach { persona ->
                                val isSelected = selectedPersonaId == persona.id
                                Box(
                                    modifier = Modifier
                                        .clip(RoundedCornerShape(4.dp))
                                        .background(
                                            if (isSelected) persona.color
                                            else persona.color.copy(alpha = 0.12f)
                                        )
                                        .border(
                                            1.dp,
                                            persona.color,
                                            RoundedCornerShape(4.dp)
                                        )
                                        .clickable {
                                            selectedPersonaId =
                                                if (isSelected) "all" else persona.id
                                        }
                                        .padding(horizontal = 8.dp, vertical = 5.dp)
                                ) {
                                    Text(
                                        text = persona.cursorText,
                                        fontFamily = FontFamily.Monospace,
                                        fontWeight = FontWeight.Bold,
                                        fontSize = 10.sp,
                                        color = if (isSelected) Color.White else persona.color
                                    )
                                }
                            }
                        }

                        if (activePersona != null) {
                            Spacer(modifier = Modifier.height(8.dp))
                            Box(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clip(RoundedCornerShape(4.dp))
                                    .background(activePersona.color.copy(alpha = 0.10f))
                                    .border(
                                        1.dp,
                                        activePersona.color,
                                        RoundedCornerShape(4.dp)
                                    )
                                    .padding(10.dp)
                            ) {
                                Text(
                                    text = activePersona.callout,
                                    fontFamily = FontFamily.Monospace,
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.SemiBold,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(14.dp))

                        // Primary Action Buttons
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(4.dp))
                                    .background(FigmaBlue)
                                    .clickable { onNavigate(PortfolioScreen.PROJECTS) }
                                    .padding(horizontal = 12.dp, vertical = 9.dp)
                                    .testTag("btn_see_my_work")
                            ) {
                                Text(
                                    text = "▶ Inspect Case Studies (${PortfolioDataSource.projects.size})",
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 11.sp,
                                    color = Color.White
                                )
                            }

                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(4.dp))
                                    .background(FigmaToolbarDark)
                                    .clickable { onContactClick() }
                                    .padding(horizontal = 12.dp, vertical = 9.dp)
                                    .testTag("btn_get_in_touch")
                            ) {
                                Text(
                                    text = "✉ Contact Kasak",
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 11.sp,
                                    color = Color.White
                                )
                            }

                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(4.dp))
                                    .border(
                                        1.dp,
                                        MaterialTheme.colorScheme.outline,
                                        RoundedCornerShape(4.dp)
                                    )
                                    .clickable {
                                        val intent = Intent(
                                            Intent.ACTION_VIEW,
                                            Uri.parse("https://portfoliokasak.netlify.app/Kasak_Resume.pdf")
                                        )
                                        runCatching { context.startActivity(intent) }
                                    }
                                    .padding(horizontal = 12.dp, vertical = 9.dp)
                                    .testTag("btn_download_resume")
                            ) {
                                Text(
                                    text = "↓ Resume.pdf",
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.SemiBold,
                                    fontSize = 11.sp,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(14.dp))

                        // 4 Component Metric Tokens Grid
                        val tokenItems = listOf(
                            Triple("Token_01 // Academic", "94.5%", "B.Tech AI & Data Science"),
                            Triple("Token_02 // National", "GATE 2026", "Qualified · Data Science & AI"),
                            Triple("Token_03 // Eligibility", "UGC NET", "Qualified · Computer Science"),
                            Triple("Token_04 // Authorship", "1 Book + 3", "Hello AI (ISBN 9999331718)")
                        )
                        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            tokenItems.chunked(2).forEach { rowItems ->
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                                ) {
                                    rowItems.forEach { (tokenLabel, metricValue, subtitle) ->
                                        Box(
                                            modifier = Modifier
                                                .weight(1f)
                                                .clip(RoundedCornerShape(4.dp))
                                                .background(MaterialTheme.colorScheme.background)
                                                .border(
                                                    1.dp,
                                                    MaterialTheme.colorScheme.outline.copy(alpha = 0.5f),
                                                    RoundedCornerShape(4.dp)
                                                )
                                                .padding(10.dp)
                                        ) {
                                            Column {
                                                Text(
                                                    text = "❖ $tokenLabel",
                                                    fontFamily = FontFamily.Monospace,
                                                    fontWeight = FontWeight.Bold,
                                                    fontSize = 9.sp,
                                                    color = FigmaPurple
                                                )
                                                Spacer(modifier = Modifier.height(3.dp))
                                                Text(
                                                    text = metricValue,
                                                    style = MaterialTheme.typography.titleMedium.copy(
                                                        fontWeight = FontWeight.ExtraBold
                                                    ),
                                                    color = MaterialTheme.colorScheme.onSurface
                                                )
                                                Text(
                                                    text = subtitle,
                                                    style = MaterialTheme.typography.bodySmall,
                                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                                    maxLines = 1
                                                )
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        // =====================================================================
        // SECTION 02 // FEATURED CASE STUDIES (Purple Master Components + Flip)
        // =====================================================================
        item {
            val projects = PortfolioDataSource.projects
            Column(modifier = Modifier.fillMaxWidth()) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(bottom = 4.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "❖ Master_Components // Featured_Case_Studies",
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        fontSize = 10.sp,
                        color = FigmaPurple
                    )
                    Text(
                        text = "Slide ${activeCaseStudySlide + 1} / ${projects.size}",
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        color = FigmaPurple
                    )
                }

                FigmaSelectionArtboard(
                    borderColor = FigmaPurple,
                    dimensionLabel = "❖ Component_Set · Interactive Prototype"
                ) {
                    Column(modifier = Modifier.fillMaxWidth()) {
                        // Prototype Slide Switcher Bar
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .horizontalScroll(rememberScrollState()),
                            horizontalArrangement = Arrangement.spacedBy(6.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            projects.forEachIndexed { index, proj ->
                                val isCurrent = index == activeCaseStudySlide
                                Box(
                                    modifier = Modifier
                                        .clip(RoundedCornerShape(4.dp))
                                        .background(
                                            if (isCurrent) FigmaPurple
                                            else MaterialTheme.colorScheme.background
                                        )
                                        .border(
                                            1.dp,
                                            if (isCurrent) FigmaPurple
                                            else MaterialTheme.colorScheme.outline.copy(alpha = 0.5f),
                                            RoundedCornerShape(4.dp)
                                        )
                                        .clickable { activeCaseStudySlide = index }
                                        .padding(horizontal = 9.dp, vertical = 5.dp)
                                ) {
                                    Text(
                                        text = "❖ 0${index + 1} · ${proj.title.take(16)}",
                                        fontFamily = FontFamily.Monospace,
                                        fontWeight = FontWeight.Bold,
                                        fontSize = 10.sp,
                                        color = if (isCurrent) Color.White
                                        else MaterialTheme.colorScheme.onSurface
                                    )
                                }
                            }
                        }

                        Spacer(modifier = Modifier.height(12.dp))

                        val currentProject =
                            projects.getOrElse(activeCaseStudySlide) { projects.first() }

                        AnimatedContent(
                            targetState = currentProject,
                            transitionSpec = {
                                fadeIn(animationSpec = tween(220)) togetherWith
                                    fadeOut(animationSpec = tween(180))
                            },
                            label = "case_study_prototype_slide"
                        ) { project ->
                            Column(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clickable {
                                        if (project.hasCaseStudy) {
                                            onOpenCampusHireDetail()
                                        } else {
                                            onNavigate(PortfolioScreen.PROJECTS)
                                        }
                                    }
                            ) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text(
                                        text = "❖ Case_Study_0${activeCaseStudySlide + 1} // ${project.category}",
                                        fontFamily = FontFamily.Monospace,
                                        fontWeight = FontWeight.Bold,
                                        fontSize = 10.sp,
                                        color = FigmaPurple
                                    )
                                    Box(
                                        modifier = Modifier
                                            .clip(RoundedCornerShape(3.dp))
                                            .background(FigmaGreen.copy(alpha = 0.14f))
                                            .padding(horizontal = 6.dp, vertical = 2.dp)
                                    ) {
                                        Text(
                                            text = "VERIFIED PIPELINE",
                                            fontFamily = FontFamily.Monospace,
                                            fontWeight = FontWeight.Bold,
                                            fontSize = 9.sp,
                                            color = FigmaGreen
                                        )
                                    }
                                }

                                Spacer(modifier = Modifier.height(6.dp))

                                Text(
                                    text = project.title,
                                    style = MaterialTheme.typography.titleLarge.copy(
                                        fontWeight = FontWeight.ExtraBold,
                                        fontSize = 20.sp
                                    ),
                                    color = MaterialTheme.colorScheme.onSurface
                                )

                                Spacer(modifier = Modifier.height(4.dp))

                                Text(
                                    text = project.description,
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )

                                Spacer(modifier = Modifier.height(10.dp))

                                // Dark Prototype Preview Card inside Case Study
                                Box(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clip(RoundedCornerShape(6.dp))
                                        .background(FigmaToolbarDark)
                                        .padding(12.dp)
                                ) {
                                    Column {
                                        Row(
                                            modifier = Modifier.fillMaxWidth(),
                                            horizontalArrangement = Arrangement.SpaceBetween
                                        ) {
                                            Text(
                                                text = "PROTOTYPE TELEMETRY // OUTPUT",
                                                fontFamily = FontFamily.Monospace,
                                                fontSize = 9.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = Color(0xFF9E9EA6)
                                            )
                                            Text(
                                                text = "Tap to inspect prototype ↗",
                                                fontFamily = FontFamily.Monospace,
                                                fontSize = 9.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = FigmaBlue
                                            )
                                        }
                                        Spacer(modifier = Modifier.height(6.dp))
                                        Text(
                                            text = "▸ Stack: ${project.techStack.joinToString(" · ")}",
                                            fontFamily = FontFamily.Monospace,
                                            fontSize = 11.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = FigmaGreen
                                        )
                                        Spacer(modifier = Modifier.height(4.dp))
                                        Text(
                                            text = "▸ Repository: ${project.githubUrl}",
                                            fontFamily = FontFamily.Monospace,
                                            fontSize = 10.sp,
                                            color = Color.White.copy(alpha = 0.85f),
                                            maxLines = 1
                                        )
                                    }
                                }

                                Spacer(modifier = Modifier.height(10.dp))

                                FlowRow(
                                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                                    verticalArrangement = Arrangement.spacedBy(6.dp)
                                ) {
                                    project.tags.forEach { tech ->
                                        Box(
                                            modifier = Modifier
                                                .clip(RoundedCornerShape(3.dp))
                                                .background(MaterialTheme.colorScheme.background)
                                                .border(
                                                    1.dp,
                                                    MaterialTheme.colorScheme.outline.copy(alpha = 0.5f),
                                                    RoundedCornerShape(3.dp)
                                                )
                                                .padding(horizontal = 7.dp, vertical = 3.dp)
                                        ) {
                                            Text(
                                                text = tech,
                                                fontFamily = FontFamily.Monospace,
                                                fontSize = 10.sp,
                                                fontWeight = FontWeight.Medium,
                                                color = MaterialTheme.colorScheme.onSurface
                                            )
                                        }
                                    }
                                }
                            }
                        }

                        Spacer(modifier = Modifier.height(12.dp))

                        // Next / Prev Slide Flip Controls + View All Artboards
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                Box(
                                    modifier = Modifier
                                        .clip(RoundedCornerShape(4.dp))
                                        .border(
                                            1.dp,
                                            MaterialTheme.colorScheme.outline,
                                            RoundedCornerShape(4.dp)
                                        )
                                        .clickable {
                                            activeCaseStudySlide =
                                                if (activeCaseStudySlide > 0) activeCaseStudySlide - 1
                                                else projects.lastIndex
                                        }
                                        .padding(horizontal = 10.dp, vertical = 5.dp)
                                ) {
                                    Text(
                                        text = "← Prev Slide",
                                        fontFamily = FontFamily.Monospace,
                                        fontSize = 10.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = MaterialTheme.colorScheme.onSurface
                                    )
                                }
                                Box(
                                    modifier = Modifier
                                        .clip(RoundedCornerShape(4.dp))
                                        .background(FigmaPurple)
                                        .clickable {
                                            activeCaseStudySlide =
                                                (activeCaseStudySlide + 1) % projects.size
                                        }
                                        .padding(horizontal = 10.dp, vertical = 5.dp)
                                ) {
                                    Text(
                                        text = "Flip Next Slide →",
                                        fontFamily = FontFamily.Monospace,
                                        fontSize = 10.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = Color.White
                                    )
                                }
                            }

                            Text(
                                text = "All Artboards →",
                                fontFamily = FontFamily.Monospace,
                                fontSize = 10.sp,
                                fontWeight = FontWeight.Bold,
                                color = FigmaBlue,
                                modifier = Modifier
                                    .clickable { onNavigate(PortfolioScreen.PROJECTS) }
                                    .testTag("quick_nav_projects")
                            )
                        }
                    }
                }
            }
        }

        // =====================================================================
        // FRAME 03 // CAREER_PROGRESSION_TIMELINE (Prototype Flow Nodes)
        // =====================================================================
        item {
            val experiences = PortfolioDataSource.workExperiences
            Column(modifier = Modifier.fillMaxWidth()) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(bottom = 4.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Frame 03 // Career_Progression_Timeline",
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        fontSize = 10.sp,
                        color = FigmaBlue
                    )
                    Text(
                        text = "Inspect Full Timeline →",
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        color = FigmaBlue,
                        modifier = Modifier
                            .clickable { onNavigate(PortfolioScreen.EXPERIENCE) }
                            .testTag("quick_nav_experience")
                    )
                }

                FigmaSelectionArtboard(
                    borderColor = FigmaBlue,
                    dimensionLabel = "3 Connected Prototype Nodes"
                ) {
                    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        experiences.forEachIndexed { idx, exp ->
                            val isCurrent = idx == 0
                            Column {
                                Box(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clip(RoundedCornerShape(4.dp))
                                        .background(MaterialTheme.colorScheme.background)
                                        .border(
                                            1.dp,
                                            if (isCurrent) FigmaBlue
                                            else MaterialTheme.colorScheme.outline.copy(alpha = 0.5f),
                                            RoundedCornerShape(4.dp)
                                        )
                                        .padding(12.dp)
                                ) {
                                    Column {
                                        Row(
                                            modifier = Modifier.fillMaxWidth(),
                                            horizontalArrangement = Arrangement.SpaceBetween,
                                            verticalAlignment = Alignment.CenterVertically
                                        ) {
                                            Text(
                                                text = "Node_0${idx + 1} // ${exp.period}",
                                                fontFamily = FontFamily.Monospace,
                                                fontSize = 10.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = FigmaBlue
                                            )
                                            if (isCurrent) {
                                                Box(
                                                    modifier = Modifier
                                                        .clip(RoundedCornerShape(3.dp))
                                                        .background(FigmaGreen.copy(alpha = 0.15f))
                                                        .padding(horizontal = 6.dp, vertical = 2.dp)
                                                ) {
                                                    Text(
                                                        text = "● ACTIVE NODE",
                                                        fontFamily = FontFamily.Monospace,
                                                        fontSize = 9.sp,
                                                        fontWeight = FontWeight.Bold,
                                                        color = FigmaGreen
                                                    )
                                                }
                                            }
                                        }
                                        Spacer(modifier = Modifier.height(4.dp))
                                        Text(
                                            text = exp.title,
                                            style = MaterialTheme.typography.titleMedium.copy(
                                                fontWeight = FontWeight.ExtraBold
                                            ),
                                            color = MaterialTheme.colorScheme.onSurface
                                        )
                                        Text(
                                            text = exp.company,
                                            fontFamily = FontFamily.Monospace,
                                            fontSize = 11.sp,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                        Spacer(modifier = Modifier.height(6.dp))
                                        Text(
                                            text = exp.achievements.firstOrNull() ?: exp.description,
                                            style = MaterialTheme.typography.bodySmall,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                    }
                                }

                                if (idx < experiences.lastIndex) {
                                    Row(
                                        modifier = Modifier.padding(start = 16.dp, top = 4.dp),
                                        verticalAlignment = Alignment.CenterVertically
                                    ) {
                                        Text(
                                            text = "↓ Prototype Flow Connection",
                                            fontFamily = FontFamily.Monospace,
                                            fontSize = 9.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = FigmaBlue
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
        // COMPONENT 04 // 3D BOOK "HELLO AI" & PEER-REVIEWED RESEARCH
        // =====================================================================
        item {
            Column(modifier = Modifier.fillMaxWidth()) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(bottom = 4.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "❖ Component 04 // Book_&_Research_Publications",
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        fontSize = 10.sp,
                        color = FigmaPurple
                    )
                    Text(
                        text = "1 Book + 3 Journals",
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }

                FigmaSelectionArtboard(
                    borderColor = FigmaPurple,
                    dimensionLabel = "ISBN 9999331718 · Verified"
                ) {
                    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        PortfolioDataSource.milestones.forEachIndexed { idx, milestone ->
                            val isBook = idx == 0
                            if (isBook) {
                                // Interactive 3D Flippable Book Cover Block
                                Box(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .graphicsLayer {
                                            rotationY = if (bookFlipped) 6f else -4f
                                        }
                                        .clip(RoundedCornerShape(6.dp))
                                        .background(FigmaToolbarDark)
                                        .border(1.5.dp, FigmaPurple, RoundedCornerShape(6.dp))
                                        .clickable { bookFlipped = !bookFlipped }
                                        .padding(14.dp)
                                        .testTag("milestone_card_${milestone.id}")
                                ) {
                                    Column {
                                        Row(
                                            modifier = Modifier.fillMaxWidth(),
                                            horizontalArrangement = Arrangement.SpaceBetween,
                                            verticalAlignment = Alignment.CenterVertically
                                        ) {
                                            Box(
                                                modifier = Modifier
                                                    .clip(RoundedCornerShape(3.dp))
                                                    .background(FigmaPurple)
                                                    .padding(horizontal = 6.dp, vertical = 2.dp)
                                            ) {
                                                Text(
                                                    text = "PUBLISHED BOOK · TAP TO TILT 3D",
                                                    fontFamily = FontFamily.Monospace,
                                                    fontWeight = FontWeight.Bold,
                                                    fontSize = 9.sp,
                                                    color = Color.White
                                                )
                                            }
                                            Text(
                                                text = "ISBN 9999331718",
                                                fontFamily = FontFamily.Monospace,
                                                fontWeight = FontWeight.Bold,
                                                fontSize = 10.sp,
                                                color = FigmaGreen
                                            )
                                        }
                                        Spacer(modifier = Modifier.height(8.dp))
                                        Text(
                                            text = "Hello AI: A Friendly Introduction to Machine Learning",
                                            style = MaterialTheme.typography.titleMedium.copy(
                                                fontWeight = FontWeight.ExtraBold
                                            ),
                                            color = Color.White
                                        )
                                        Text(
                                            text = "Eliva Press · Sole Author (Kasak Batra)",
                                            fontFamily = FontFamily.Monospace,
                                            fontSize = 10.sp,
                                            color = Color(0xFFB3B3B8)
                                        )
                                        Spacer(modifier = Modifier.height(6.dp))
                                        Text(
                                            text = milestone.caption,
                                            style = MaterialTheme.typography.bodySmall,
                                            color = Color(0xFFD4D4D8)
                                        )
                                    }
                                }
                            } else {
                                // Peer-Reviewed Paper Row
                                Box(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clip(RoundedCornerShape(4.dp))
                                        .background(MaterialTheme.colorScheme.background)
                                        .border(
                                            1.dp,
                                            MaterialTheme.colorScheme.outline.copy(alpha = 0.5f),
                                            RoundedCornerShape(4.dp)
                                        )
                                        .padding(10.dp)
                                        .testTag("milestone_card_${milestone.id}")
                                ) {
                                    Column {
                                        Row(
                                            modifier = Modifier.fillMaxWidth(),
                                            horizontalArrangement = Arrangement.SpaceBetween
                                        ) {
                                            Text(
                                                text = milestone.tags.joinToString(" · "),
                                                fontFamily = FontFamily.Monospace,
                                                fontSize = 9.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = FigmaBlue
                                            )
                                            Text(
                                                text = "✓ PEER-REVIEWED",
                                                fontFamily = FontFamily.Monospace,
                                                fontSize = 9.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = FigmaGreen
                                            )
                                        }
                                        Spacer(modifier = Modifier.height(3.dp))
                                        Text(
                                            text = milestone.highlight,
                                            style = MaterialTheme.typography.titleSmall.copy(
                                                fontWeight = FontWeight.Bold
                                            ),
                                            color = MaterialTheme.colorScheme.onSurface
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
        // FRAME 05 // TECHNICAL_SYSTEM_TOKENS & CREDENTIALS
        // =====================================================================
        item {
            Column(modifier = Modifier.fillMaxWidth()) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(bottom = 4.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Frame 05 // Design_&_Data_System_Tokens",
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        fontSize = 10.sp,
                        color = FigmaBlue
                    )
                    Text(
                        text = "Inspect All Tokens →",
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        color = FigmaBlue,
                        modifier = Modifier
                            .clickable { onNavigate(PortfolioScreen.SKILLS) }
                            .testTag("quick_nav_skills")
                    )
                }

                FigmaSelectionArtboard(
                    borderColor = FigmaBlue,
                    dimensionLabel = "6 Token Collections"
                ) {
                    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        PortfolioDataSource.skillCategories.take(4).forEach { category ->
                            Column {
                                Text(
                                    text = "❖ ${category.title.uppercase()}",
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 10.sp,
                                    color = FigmaPurple
                                )
                                Spacer(modifier = Modifier.height(4.dp))
                                FlowRow(
                                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                                    verticalArrangement = Arrangement.spacedBy(6.dp)
                                ) {
                                    category.skills.forEach { skill ->
                                        Box(
                                            modifier = Modifier
                                                .clip(RoundedCornerShape(3.dp))
                                                .background(MaterialTheme.colorScheme.background)
                                                .border(
                                                    1.dp,
                                                    MaterialTheme.colorScheme.outline.copy(alpha = 0.5f),
                                                    RoundedCornerShape(3.dp)
                                                )
                                                .padding(horizontal = 8.dp, vertical = 4.dp)
                                        ) {
                                            Text(
                                                text = skill.name,
                                                fontFamily = FontFamily.Monospace,
                                                fontSize = 10.sp,
                                                fontWeight = FontWeight.SemiBold,
                                                color = MaterialTheme.colorScheme.onSurface
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        // =====================================================================
        // COMPONENT 07 // INTERACTIVE PERSONA FOOTER (Dhiraj Chouhan Footer)
        // =====================================================================
        item {
            val email = "arorakasak2005@gmail.com"
            FigmaSelectionArtboard(
                borderColor = FigmaPurple,
                dimensionLabel = "❖ Interactive_Persona_Footer"
            ) {
                Column(modifier = Modifier.fillMaxWidth()) {
                    Text(
                        text = "❖ Component 07 // Let's Talk Data & Audit",
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        fontSize = 10.sp,
                        color = FigmaPurple
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = "Ready to collaborate on Data Science, Analytics & Remote Audit.",
                        style = MaterialTheme.typography.titleMedium.copy(
                            fontWeight = FontWeight.ExtraBold
                        ),
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = email,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        fontSize = 13.sp,
                        color = FigmaBlue,
                        modifier = Modifier.clickable {
                            val intent = Intent(Intent.ACTION_SENDTO).apply {
                                data = Uri.parse("mailto:$email")
                            }
                            runCatching { context.startActivity(intent) }
                        }
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = "Drafts / Kasak_Batra_Portfolio_2026.fig · Young Professional @ CAG of India",
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }
    }
}

/**
 * Reusable Figma Selection Bounding Box with 4 corner square handles (`□`)
 * and a bottom-center dimension pill, matching Dhiraj Chouhan's portfolio aesthetic.
 */
@Composable
fun FigmaSelectionArtboard(
    borderColor: Color,
    dimensionLabel: String,
    modifier: Modifier = Modifier,
    content: @Composable () -> Unit
) {
    Box(modifier = modifier.fillMaxWidth()) {
        Surface(
            color = MaterialTheme.colorScheme.surface,
            modifier = Modifier
                .fillMaxWidth()
                .padding(3.dp)
                .border(1.5.dp, borderColor)
        ) {
            Box(modifier = Modifier.padding(14.dp)) {
                content()
            }
        }

        // Top-Left Corner Handle
        Box(
            modifier = Modifier
                .size(7.dp)
                .align(Alignment.TopStart)
                .background(Color.White)
                .border(1.5.dp, borderColor)
        )
        // Top-Right Corner Handle
        Box(
            modifier = Modifier
                .size(7.dp)
                .align(Alignment.TopEnd)
                .background(Color.White)
                .border(1.5.dp, borderColor)
        )
        // Bottom-Left Corner Handle
        Box(
            modifier = Modifier
                .size(7.dp)
                .align(Alignment.BottomStart)
                .background(Color.White)
                .border(1.5.dp, borderColor)
        )
        // Bottom-Right Corner Handle
        Box(
            modifier = Modifier
                .size(7.dp)
                .align(Alignment.BottomEnd)
                .background(Color.White)
                .border(1.5.dp, borderColor)
        )

        // Dimension Pill at Bottom-Center
        Box(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .clip(RoundedCornerShape(2.dp))
                .background(borderColor)
                .padding(horizontal = 6.dp, vertical = 1.dp)
        ) {
            Text(
                text = dimensionLabel,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                fontSize = 8.sp,
                color = Color.White
            )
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
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(3.dp))
                        .background(FigmaBlue.copy(alpha = 0.14f))
                        .padding(horizontal = 6.dp, vertical = 2.dp)
                ) {
                    Text(
                        text = "FRAME-$number",
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        fontSize = 10.sp,
                        color = FigmaBlue
                    )
                }
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = displayCategory.uppercase(),
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.SemiBold,
                    fontSize = 10.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }

            if (actionLabel != null && onActionClick != null) {
                Text(
                    text = actionLabel,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    fontSize = 11.sp,
                    color = FigmaBlue,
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
            color = MaterialTheme.colorScheme.onSurface
        )

        Spacer(modifier = Modifier.height(6.dp))
        HorizontalDivider(thickness = 1.dp, color = MaterialTheme.colorScheme.outline)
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
