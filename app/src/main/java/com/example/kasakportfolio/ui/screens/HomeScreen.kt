package com.example.kasakportfolio.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.OpenInNew
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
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
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.model.MilestoneItem
import com.example.kasakportfolio.model.PortfolioDataSource
import com.example.kasakportfolio.ui.components.PortfolioScreen
import com.example.kasakportfolio.ui.theme.AccentMustard
import com.example.kasakportfolio.ui.theme.AccentOrange
import com.example.kasakportfolio.ui.theme.CanvasAlabaster
import com.example.kasakportfolio.ui.theme.HairlineDark
import com.example.kasakportfolio.ui.theme.SurfaceCream
import com.example.kasakportfolio.ui.theme.SurfaceSand
import com.example.kasakportfolio.ui.theme.TextInk
import com.example.kasakportfolio.ui.theme.TextLabelMuted
import com.example.kasakportfolio.ui.theme.TextMuted

@Composable
fun HomeScreen(
    onNavigate: (PortfolioScreen) -> Unit,
    onContactClick: () -> Unit,
    onOpenCampusHireDetail: () -> Unit = {},
    touchPoint: Offset? = null,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(CanvasAlabaster)
            .testTag("home_screen_content")
            .padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(22.dp)
    ) {
        // =========================================================================
        // 1. WALL OF PORTFOLIOS HERO: Availability Pill + Expressive Title + 3D Polaroid Deck
        // =========================================================================
        item {
            EditorialHeroSection(
                onSeeMyWork = { onNavigate(PortfolioScreen.PROJECTS) },
                onGetInTouch = onContactClick,
                onDownloadResume = {
                    val intent = Intent(
                        Intent.ACTION_VIEW,
                        Uri.parse("https://portfoliokasak.netlify.app/Kasak_Resume.pdf")
                    )
                    context.startActivity(intent)
                },
                onOpenLinkedIn = {
                    val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://www.linkedin.com/in/kasak-batra/"))
                    context.startActivity(intent)
                },
                onOpenGitHub = {
                    val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://github.com/KASAKBATRA"))
                    context.startActivity(intent)
                },
                onOpenEmail = {
                    val intent = Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:arorakasak2005@gmail.com"))
                    context.startActivity(Intent.createChooser(intent, "Send Email"))
                }
            )
        }

        // =========================================================================
        // 2. FEATURED CASE STUDIES (With Interactive 3D Slide Deck Flip & Mockups)
        // =========================================================================
        item {
            WallOfPortfoliosCaseStudiesSection(
                onOpenMapMyWork = {
                    val intent = Intent(
                        Intent.ACTION_VIEW,
                        Uri.parse("https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-")
                    )
                    context.startActivity(intent)
                },
                onOpenCampusHire = onOpenCampusHireDetail,
                onOpenAllProjects = { onNavigate(PortfolioScreen.PROJECTS) },
                onOpenEmotionsMemoria = {
                    val intent = Intent(
                        Intent.ACTION_VIEW,
                        Uri.parse("https://emotionsmemoria.netlify.app/")
                    )
                    context.startActivity(intent)
                }
            )
        }

        // =========================================================================
        // 3. EXPERIENCE & IMPACT (CAG Young Professional, DICS Faculty, CAG Intern)
        // =========================================================================
        item {
            WallOfPortfoliosExperienceSection()
        }

        // =========================================================================
        // 4. AUTHORED BOOK ("Hello AI" 3D Rotatable Hardcover) & RESEARCH PAPERS
        // =========================================================================
        item {
            Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
                WopSectionBadgeHeader(
                    badge = "03 // AUTHORSHIP & RESEARCH",
                    title = "Published ",
                    italicAccent = "book & papers."
                )

                Interactive3DBookFeatureBlock(
                    onOpenAmazon = {
                        val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://www.amazon.in/dp/9999331718"))
                        context.startActivity(intent)
                    }
                )

                PortfolioDataSource.milestones.forEachIndexed { index, milestone ->
                    MilestoneCard(
                        indexNumber = "0${index + 1}",
                        milestone = milestone,
                        onClick = {
                            milestone.linkUrl?.let { url ->
                                val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
                                context.startActivity(intent)
                            }
                        }
                    )
                }
            }
        }

        // =========================================================================
        // 5. CRAFT & TECHNICAL STACK BENTO
        // =========================================================================
        item {
            Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
                WopSectionBadgeHeader(
                    badge = "04 // TECHNICAL TOOLKIT",
                    title = "Craft & ",
                    italicAccent = "technical stack."
                )
                AuditSkillsTable()
            }
        }

        // =========================================================================
        // 6. EDUCATION & NATIONAL EXAMS (94.5% B.Tech, GATE 2026, UGC NET)
        // =========================================================================
        item {
            Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
                WopSectionBadgeHeader(
                    badge = "05 // EDUCATION & HONORS",
                    title = "Academic ",
                    italicAccent = "pedigree & merit."
                )

                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(24.dp))
                        .background(SurfaceCream)
                        .border(1.dp, HairlineDark, RoundedCornerShape(24.dp))
                        .padding(20.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Box(
                            modifier = Modifier
                                .clip(CircleShape)
                                .background(SurfaceSand)
                                .padding(horizontal = 10.dp, vertical = 4.dp)
                        ) {
                            Text(
                                text = "2022 – 2026 · GGSIPU",
                                fontSize = 10.sp,
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.Bold,
                                color = TextInk
                            )
                        }
                        Box(
                            modifier = Modifier
                                .clip(CircleShape)
                                .background(Color(0xFFECFDF5))
                                .padding(horizontal = 10.dp, vertical = 4.dp)
                        ) {
                            Text(
                                text = "94.5% AGGREGATE",
                                fontSize = 10.sp,
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.Bold,
                                color = Color(0xFF047857)
                            )
                        }
                    }

                    Text(
                        text = "B.Tech in Artificial Intelligence & Data Science",
                        fontSize = 21.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = TextInk
                    )
                    Text(
                        text = "Qualified GATE 2026 (DA) & UGC NET (Computer Science) · EPAM Scholar.",
                        fontSize = 14.sp,
                        color = TextMuted,
                        lineHeight = 20.sp
                    )
                }
            }
        }

        // =========================================================================
        // 7. WALL OF PORTFOLIOS DARK ROUNDED FOOTER CARD
        // =========================================================================
        item {
            Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(28.dp))
                        .background(TextInk)
                        .padding(24.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(Color(0xFF27272A))
                            .padding(horizontal = 12.dp, vertical = 5.dp)
                    ) {
                        Text(
                            text = "06 // OPEN FOR AI & DATA COLLABORATIONS",
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            color = Color(0xFFFBBF24)
                        )
                    }

                    Text(
                        text = buildAnnotatedString {
                            append("Let's build something ")
                            withStyle(
                                SpanStyle(
                                    color = AccentOrange,
                                    fontFamily = FontFamily.Serif,
                                    fontStyle = FontStyle.Italic,
                                    fontWeight = FontWeight.Normal
                                )
                            ) {
                                append("audit-ready & intelligent.")
                            }
                        },
                        fontSize = 28.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = Color.White,
                        lineHeight = 34.sp
                    )

                    Box(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(AccentOrange)
                            .clickable {
                                val intent = Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:arorakasak2005@gmail.com"))
                                context.startActivity(Intent.createChooser(intent, "Send Email"))
                            }
                            .padding(horizontal = 18.dp, vertical = 12.dp)
                    ) {
                        Text(
                            text = "arorakasak2005@gmail.com ↗",
                            fontSize = 13.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            color = Color.White
                        )
                    }
                }

                QuickNavigationRow(onNavigate = onNavigate)

                Text(
                    text = "Crafted by Kasak · 2026 · Young Professional @ CAG of India",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextLabelMuted,
                    modifier = Modifier.padding(vertical = 8.dp)
                )

                Spacer(modifier = Modifier.height(70.dp))
            }
        }
    }
}

@Composable
private fun WopSectionBadgeHeader(
    badge: String,
    title: String,
    italicAccent: String
) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Box(
            modifier = Modifier
                .clip(CircleShape)
                .background(SurfaceCream)
                .border(1.dp, HairlineDark, CircleShape)
                .padding(horizontal = 12.dp, vertical = 5.dp)
        ) {
            Text(
                text = badge,
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange
            )
        }
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = buildAnnotatedString {
                append(title)
                withStyle(
                    SpanStyle(
                        color = AccentOrange,
                        fontFamily = FontFamily.Serif,
                        fontStyle = FontStyle.Italic,
                        fontWeight = FontWeight.Normal
                    )
                ) {
                    append(italicAccent)
                }
            },
            fontSize = 28.sp,
            fontWeight = FontWeight.ExtraBold,
            color = TextInk
        )
    }
}

@Composable
fun EditorialHeroSection(
    stageLabel: String = "",
    onSeeMyWork: () -> Unit,
    onGetInTouch: () -> Unit,
    onDownloadResume: () -> Unit,
    onOpenLinkedIn: () -> Unit,
    onOpenGitHub: () -> Unit,
    onOpenEmail: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(top = 8.dp)
            .testTag("hero_card"),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        // Availability Pill
        Row(
            modifier = Modifier
                .clip(CircleShape)
                .background(SurfaceCream)
                .border(1.dp, HairlineDark, CircleShape)
                .padding(horizontal = 14.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(8.dp)
                    .clip(CircleShape)
                    .background(Color(0xFF10B981))
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
                text = "Young Professional (Data Analytics) @ CAG · New Delhi",
                fontSize = 11.sp,
                fontWeight = FontWeight.SemiBold,
                color = TextInk
            )
        }

        Spacer(modifier = Modifier.height(16.dp))

        // Expressive Mixed Typography Headline (Wall of Portfolios Style)
        Text(
            text = buildAnnotatedString {
                append("Hi, I'm ")
                withStyle(SpanStyle(color = AccentOrange)) {
                    append("Kasak")
                }
                append(" — turning messy data into ")
                withStyle(
                    SpanStyle(
                        fontFamily = FontFamily.Serif,
                        fontStyle = FontStyle.Italic,
                        fontWeight = FontWeight.Normal,
                        color = AccentOrange
                    )
                ) {
                    append("audit-ready insight")
                }
                append(" & building intelligent AI systems.")
            },
            fontSize = 32.sp,
            fontWeight = FontWeight.ExtraBold,
            color = TextInk,
            lineHeight = 38.sp,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(10.dp))

        Text(
            text = "AI & Data Science graduate (94.5% aggregate) at the Office of the Comptroller & Auditor General of India, published author of Hello AI, and GATE 2026 & UGC NET qualified researcher.",
            fontSize = 14.sp,
            color = TextMuted,
            lineHeight = 21.sp,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(16.dp))

        // Rounded Pill CTAs
        Row(
            horizontalArrangement = Arrangement.spacedBy(10.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .clip(CircleShape)
                    .background(TextInk)
                    .clickable(onClick = onSeeMyWork)
                    .padding(horizontal = 18.dp, vertical = 11.dp)
                    .testTag("btn_see_my_work")
            ) {
                Text(
                    text = "Explore Case Studies",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color.White
                )
            }

            Box(
                modifier = Modifier
                    .clip(CircleShape)
                    .background(SurfaceCream)
                    .border(1.dp, HairlineDark, CircleShape)
                    .clickable(onClick = onGetInTouch)
                    .padding(horizontal = 16.dp, vertical = 11.dp)
                    .testTag("btn_get_in_touch")
            ) {
                Text(
                    text = "Collaborate",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = TextInk
                )
            }

            Text(
                text = "Resume ↗",
                fontSize = 12.sp,
                fontWeight = FontWeight.Bold,
                color = AccentOrange,
                modifier = Modifier
                    .clickable(onClick = onDownloadResume)
                    .padding(horizontal = 6.dp, vertical = 6.dp)
                    .testTag("btn_download_resume")
            )
        }

        Spacer(modifier = Modifier.height(20.dp))

        // Tactile 3D Polaroid / Craft Bento Cards
        AnomalySampleFigureCard()

        Spacer(modifier = Modifier.height(12.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            CraftStatCard(
                badge = "B.TECH AI & DS",
                value = "94.5%",
                caption = "GGSIPU Distinction",
                modifier = Modifier.weight(1f)
            )
            CraftStatCard(
                badge = "NATIONAL EXAMS",
                value = "GATE & NET",
                caption = "Qualified 2026",
                modifier = Modifier.weight(1f)
            )
            CraftStatCard(
                badge = "PUBLISHED",
                value = "4 Works",
                caption = "1 Book · 3 Papers",
                modifier = Modifier.weight(1f)
            )
        }
    }
}

@Composable
private fun CraftStatCard(
    badge: String,
    value: String,
    caption: String,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(20.dp))
            .background(SurfaceCream)
            .border(1.dp, HairlineDark, RoundedCornerShape(20.dp))
            .padding(12.dp)
    ) {
        Text(
            text = badge,
            fontSize = 9.sp,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.Bold,
            color = AccentOrange
        )
        Spacer(modifier = Modifier.height(4.dp))
        Text(
            text = value,
            fontSize = 18.sp,
            fontWeight = FontWeight.ExtraBold,
            color = TextInk
        )
        Text(
            text = caption,
            fontSize = 10.sp,
            color = TextLabelMuted
        )
    }
}

@Composable
private fun AnomalySampleFigureCard() {
    val bars = listOf(
        Triple("B01", 0.36f, false),
        Triple("B02", 0.45f, false),
        Triple("B03", 0.31f, false),
        Triple("B04", 0.50f, false),
        Triple("B05", 0.94f, true),
        Triple("B06", 0.40f, false)
    )

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(24.dp))
            .background(TextInk)
            .padding(18.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(8.dp)
                        .clip(CircleShape)
                        .background(AccentOrange)
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = "FIG. 1 // CAG AUDIT TELEMETRY",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = Color.White
                )
            }
            Box(
                modifier = Modifier
                    .clip(CircleShape)
                    .background(Color(0xFF27272A))
                    .padding(horizontal = 8.dp, vertical = 3.dp)
            ) {
                Text(
                    text = "Z > 2.5σ",
                    fontSize = 9.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFFFBBF24)
                )
            }
        }

        Spacer(modifier = Modifier.height(12.dp))

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(110.dp)
        ) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                val thresholdY = size.height * 0.30f
                drawLine(
                    color = AccentOrange,
                    start = Offset(0f, thresholdY),
                    end = Offset(size.width, thresholdY),
                    strokeWidth = 1.dp.toPx(),
                    pathEffect = PathEffect.dashPathEffect(floatArrayOf(10f, 8f), 0f)
                )
            }

            Row(
                modifier = Modifier.fillMaxSize(),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                verticalAlignment = Alignment.Bottom
            ) {
                bars.forEach { (id, ratio, isOutlier) ->
                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .fillMaxHeight(),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Bottom
                    ) {
                        if (isOutlier) {
                            Box(
                                modifier = Modifier
                                    .clip(CircleShape)
                                    .background(AccentOrange)
                                    .padding(horizontal = 6.dp, vertical = 1.dp)
                            ) {
                                Text(
                                    text = "3.8σ",
                                    fontSize = 8.sp,
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.Bold,
                                    color = Color.White
                                )
                            }
                            Spacer(modifier = Modifier.height(3.dp))
                        }

                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .fillMaxHeight(ratio * 0.74f)
                                .clip(RoundedCornerShape(topStart = 8.dp, topEnd = 8.dp))
                                .background(
                                    if (isOutlier) {
                                        Brush.verticalGradient(
                                            colors = listOf(Color(0xFFFBBF24), AccentOrange)
                                        )
                                    } else {
                                        Brush.verticalGradient(
                                            colors = listOf(Color(0xFF3F3F46), Color(0xFF27272A))
                                        )
                                    }
                                )
                        )

                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = id,
                            fontSize = 9.sp,
                            fontFamily = FontFamily.Monospace,
                            color = if (isOutlier) AccentOrange else Color(0xFFA1A1AA)
                        )
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = "Batch B05: 14 procurement anomalies isolated at 3.8σ via KNIME & SQL validation pipeline.",
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            color = Color(0xFFD4D4D8)
        )
    }
}

private data class WopCaseStudyData(
    val number: String,
    val title: String,
    val subtitle: String,
    val category: String,
    val challenge: String,
    val solution: String,
    val tags: String,
    val onClick: () -> Unit
)

@Composable
private fun WallOfPortfoliosCaseStudiesSection(
    onOpenMapMyWork: () -> Unit,
    onOpenCampusHire: () -> Unit,
    onOpenAllProjects: () -> Unit,
    onOpenEmotionsMemoria: () -> Unit
) {
    val studies = listOf(
        WopCaseStudyData(
            number = "01",
            title = "MapMyWork",
            subtitle = "Geospatial Workforce Mapping & Regional Telemetry",
            category = "SPATIAL DATA SCIENCE · GIS",
            challenge = "Visualizing regional labor distribution and city-level density across Indian states.",
            solution = "Built an interactive Python & GeoPandas spatial engine with dynamic filters and clustering.",
            tags = "Python · GeoPandas · Pandas · Matplotlib · GIS",
            onClick = onOpenMapMyWork
        ),
        WopCaseStudyData(
            number = "02",
            title = "CampusHire Analytics",
            subtitle = "Automated Candidate Verification & SQL Placement Telemetry",
            category = "RELATIONAL DATABASE · SQL",
            challenge = "Eliminating duplicate candidate records and manual CGPA checks during campus drives.",
            solution = "Architected a normalized SQL backend that automatically validates credentials and logs audits.",
            tags = "SQL · Automated Verification · Relational Schema · JS",
            onClick = onOpenCampusHire
        ),
        WopCaseStudyData(
            number = "03",
            title = "Remote Audit & ETL Pipelines",
            subtitle = "Automated KNIME Validation & AWS S3 Lake for NREGA & GeM",
            category = "PUBLIC SECTOR AUDIT · CAG",
            challenge = "Screening millions of public procurement rows for high-sigma disbursement anomalies.",
            solution = "Engineered automated KNIME workflows, REST API connectors, and 2.5σ outlier isolation on AWS S3.",
            tags = "KNIME · REST APIs · AWS S3 · SQL · Python",
            onClick = onOpenAllProjects
        ),
        WopCaseStudyData(
            number = "04",
            title = "EmotionsMemoria",
            subtitle = "AI Emotion Detection & Sentimental Memory Capsule App",
            category = "AI WEB PRODUCT · LIVE",
            challenge = "Capturing the emotional spectrum and sentiment story behind digital photographs.",
            solution = "Deployed a live AI sentiment web platform with an 8-axis emotion wheel and memory capsules.",
            tags = "AI Emotion Wheel · React Web · Netlify Live",
            onClick = onOpenEmotionsMemoria
        )
    )

    var activeSlide by remember { mutableIntStateOf(0) }
    var flipToggle by remember { mutableStateOf(false) }
    val slideRotationY by animateFloatAsState(
        targetValue = if (flipToggle) 0f else 0f,
        animationSpec = tween(400, easing = FastOutSlowInEasing),
        label = "case_study_flip"
    )

    val currentStudy = studies[activeSlide]

    Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.Bottom
        ) {
            WopSectionBadgeHeader(
                badge = "01 // SELECTED CASE STUDIES",
                title = "Featured ",
                italicAccent = "work & systems."
            )
        }

        // Interactive 3D Slide Deck Switcher Bar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(18.dp))
                .background(SurfaceCream)
                .border(1.dp, HairlineDark, RoundedCornerShape(18.dp))
                .padding(horizontal = 12.dp, vertical = 8.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                studies.forEachIndexed { idx, cs ->
                    val isSelected = idx == activeSlide
                    Box(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(if (isSelected) TextInk else SurfaceSand)
                            .clickable {
                                activeSlide = idx
                                flipToggle = !flipToggle
                            }
                            .padding(horizontal = 10.dp, vertical = 5.dp)
                    ) {
                        Text(
                            text = "${cs.number} ${cs.title.split(" ").first()}",
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            color = if (isSelected) Color.White else TextMuted
                        )
                    }
                }
            }

            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(28.dp)
                        .clip(CircleShape)
                        .background(SurfaceSand)
                        .clickable {
                            activeSlide = (activeSlide - 1 + studies.size) % studies.size
                            flipToggle = !flipToggle
                        },
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                        contentDescription = "Previous Case Study",
                        tint = TextInk,
                        modifier = Modifier.size(14.dp)
                    )
                }
                Box(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(AccentOrange)
                        .clickable {
                            activeSlide = (activeSlide + 1) % studies.size
                            flipToggle = !flipToggle
                        }
                        .padding(horizontal = 10.dp, vertical = 6.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            text = "Flip",
                            fontSize = 10.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color.White
                        )
                        Spacer(modifier = Modifier.width(3.dp))
                        Icon(
                            imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                            contentDescription = "Flip Next Case Study",
                            tint = Color.White,
                            modifier = Modifier.size(12.dp)
                        )
                    }
                }
            }
        }

        // Featured Active Case Study Card
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .graphicsLayer {
                    rotationY = slideRotationY
                }
                .clip(RoundedCornerShape(26.dp))
                .background(SurfaceCream)
                .border(1.dp, HairlineDark, RoundedCornerShape(26.dp))
                .clickable(onClick = currentStudy.onClick)
                .padding(20.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(TextInk)
                        .padding(horizontal = 10.dp, vertical = 4.dp)
                ) {
                    Text(
                        text = "CASE ${currentStudy.number} · ${currentStudy.category}",
                        fontSize = 9.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                }
                Text(
                    text = "SLIDE 0${activeSlide + 1} / 04",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange
                )
            }

            Column {
                Text(
                    text = currentStudy.title,
                    fontSize = 26.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = TextInk
                )
                Text(
                    text = currentStudy.subtitle,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Medium,
                    color = TextMuted
                )
            }

            // Challenge & Solution Box
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(16.dp))
                    .background(CanvasAlabaster)
                    .padding(14.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                Text(
                    text = "CHALLENGE & ARCHITECTED SOLUTION",
                    fontSize = 9.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange
                )
                Text(
                    text = "${currentStudy.challenge} ${currentStudy.solution}",
                    fontSize = 13.sp,
                    color = TextInk,
                    lineHeight = 19.sp
                )
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = currentStudy.tags,
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextLabelMuted,
                    modifier = Modifier.weight(1f)
                )
                Box(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(TextInk)
                        .padding(horizontal = 14.dp, vertical = 8.dp)
                ) {
                    Text(
                        text = "Inspect ↗",
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                }
            }
        }
    }
}

@Composable
private fun WallOfPortfoliosExperienceSection() {
    val roles = listOf(
        Triple(
            "CAG · Sep 2026 – Present",
            "Young Professional (Data Analytics)",
            "Office of the Comptroller & Auditor General of India — Remote audit analytics, SQL, Python, and statistical anomaly isolation."
        ),
        Triple(
            "DICS · Jul – Sep 2026",
            "Software Faculty",
            "Delhi Institute of Computer Science — Trained 150+ students in Python, Machine Learning, DSA, and DBMS."
        ),
        Triple(
            "CAG · Jan – Jul 2026",
            "Data Analytics Intern",
            "Office of the Comptroller & Auditor General of India — Automated KNIME validation workflows, REST APIs for NREGA & GeM, and AWS S3 integration."
        )
    )

    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        WopSectionBadgeHeader(
            badge = "02 // EXPERIENCE & IMPACT",
            title = "Where I've ",
            italicAccent = "engineered & taught."
        )

        roles.forEach { (period, role, summary) ->
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(22.dp))
                    .background(SurfaceCream)
                    .border(1.dp, HairlineDark, RoundedCornerShape(22.dp))
                    .padding(18.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                Text(
                    text = period.uppercase(),
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange
                )
                Text(
                    text = role,
                    fontSize = 19.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = TextInk
                )
                Text(
                    text = summary,
                    fontSize = 14.sp,
                    color = TextMuted,
                    lineHeight = 20.sp
                )
            }
        }
    }
}

@Composable
private fun Interactive3DBookFeatureBlock(onOpenAmazon: () -> Unit) {
    var bookTilted by remember { mutableStateOf(false) }
    val bookRotationY by animateFloatAsState(
        targetValue = if (bookTilted) -30f else -14f,
        animationSpec = tween(500, easing = FastOutSlowInEasing),
        label = "3d_book_rotation"
    )

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(26.dp))
            .background(TextInk)
            .padding(20.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .clip(CircleShape)
                    .background(AccentOrange)
                    .padding(horizontal = 10.dp, vertical = 4.dp)
            ) {
                Text(
                    text = "PUBLISHED BOOK",
                    fontSize = 9.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = Color.White
                )
            }
            Box(
                modifier = Modifier
                    .clip(CircleShape)
                    .background(Color(0xFF27272A))
                    .clickable { bookTilted = !bookTilted }
                    .padding(horizontal = 10.dp, vertical = 4.dp)
            ) {
                Text(
                    text = if (bookTilted) "Reset 3D Cover ↻" else "Flip 3D Cover ↻",
                    fontSize = 9.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = Color.White
                )
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(modifier = Modifier.clickable { bookTilted = !bookTilted }) {
                Box(
                    modifier = Modifier
                        .width(120.dp)
                        .height(152.dp)
                        .offset(x = 5.dp, y = 4.dp)
                        .clip(RoundedCornerShape(topEnd = 12.dp, bottomEnd = 12.dp))
                        .background(Color(0xFFE4E4E7))
                )

                Column(
                    modifier = Modifier
                        .width(120.dp)
                        .height(152.dp)
                        .graphicsLayer {
                            rotationY = bookRotationY
                            rotationX = 4f
                            cameraDistance = 14f * density
                        }
                        .clip(RoundedCornerShape(topEnd = 12.dp, bottomEnd = 12.dp))
                        .background(Color(0xFF18181B))
                        .border(1.5.dp, AccentOrange, RoundedCornerShape(topEnd = 12.dp, bottomEnd = 12.dp))
                        .padding(12.dp),
                    verticalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = "ELIVA PRESS",
                        fontSize = 8.sp,
                        fontFamily = FontFamily.Monospace,
                        color = Color(0xFFA1A1AA)
                    )
                    Column {
                        Text(
                            text = "Hello AI",
                            fontSize = 21.sp,
                            fontWeight = FontWeight.ExtraBold,
                            color = Color.White
                        )
                        Text(
                            text = "A Friendly Introduction to Machine Learning",
                            fontSize = 9.sp,
                            color = Color(0xFFD4D4D8),
                            lineHeight = 12.sp
                        )
                    }
                    Text(
                        text = "ISBN 9999331718",
                        fontSize = 8.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFFFBBF24)
                    )
                }
            }

            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Hello AI: A Friendly Introduction to Machine Learning",
                    fontSize = 18.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = Color.White,
                    lineHeight = 23.sp
                )
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Eliva Press · ISBN 9999331718 · Author: Kasak",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = Color(0xFFA1A1AA)
                )
                Spacer(modifier = Modifier.height(10.dp))
                Text(
                    text = "View on Amazon India ↗",
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange,
                    textDecoration = TextDecoration.Underline,
                    modifier = Modifier.clickable(onClick = onOpenAmazon)
                )
            }
        }
    }
}

@Composable
private fun AuditSkillsTable() {
    val groups = listOf(
        "Languages & Core" to "Python · SQL · R · Java · C · JavaScript",
        "Analytics & Audit BI" to "KNIME · Power BI · Automated Audit Validation · ETL",
        "Machine Learning & Spatial" to "Machine Learning · OpenCV · GeoPandas · Scikit-learn",
        "Data & Cloud Infrastructure" to "AWS S3 · MySQL · REST APIs (NREGA & GeM)"
    )

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        groups.forEachIndexed { idx, (category, tools) ->
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(SurfaceCream)
                    .border(1.dp, HairlineDark, RoundedCornerShape(20.dp))
                    .padding(16.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = category,
                        fontSize = 16.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = TextInk
                    )
                    Text(
                        text = "0${idx + 1}",
                        fontSize = 11.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = AccentOrange
                    )
                }
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = tools,
                    fontSize = 13.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun MilestoneCard(
    indexNumber: String,
    milestone: MilestoneItem,
    onClick: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(20.dp))
            .background(SurfaceCream)
            .border(1.dp, HairlineDark, RoundedCornerShape(20.dp))
            .clickable(onClick = onClick)
            .padding(16.dp)
            .testTag("milestone_card_${milestone.id}"),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.Top
    ) {
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = "PAPER $indexNumber",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = milestone.highlight,
                fontSize = 16.sp,
                fontWeight = FontWeight.ExtraBold,
                color = TextInk,
                lineHeight = 21.sp
            )
            Spacer(modifier = Modifier.height(3.dp))
            Text(
                text = milestone.caption,
                fontSize = 12.sp,
                color = TextMuted,
                lineHeight = 17.sp
            )
            Spacer(modifier = Modifier.height(8.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                milestone.tags.forEach { tag ->
                    Box(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(SurfaceSand)
                            .padding(horizontal = 8.dp, vertical = 3.dp)
                    ) {
                        Text(
                            text = tag,
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            color = TextInk
                        )
                    }
                }
            }
        }

        if (milestone.linkUrl != null) {
            Icon(
                imageVector = Icons.Default.OpenInNew,
                contentDescription = "Open publication",
                tint = AccentOrange,
                modifier = Modifier.size(16.dp)
            )
        }
    }
}

@Composable
fun QuickNavigationRow(onNavigate: (PortfolioScreen) -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(22.dp))
            .background(SurfaceCream)
            .border(1.dp, HairlineDark, RoundedCornerShape(22.dp))
    ) {
        EditorialChapterLinkRow(
            number = "01",
            title = "Case Studies & Systems",
            subtitle = "MapMyWork · CampusHire · CAG Audit Pipelines",
            onClick = { onNavigate(PortfolioScreen.PROJECTS) },
            tag = "quick_nav_projects"
        )
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        EditorialChapterLinkRow(
            number = "02",
            title = "Experience & Impact",
            subtitle = "CAG of India · DICS Software Faculty",
            onClick = { onNavigate(PortfolioScreen.EXPERIENCE) },
            tag = "quick_nav_experience"
        )
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        EditorialChapterLinkRow(
            number = "04",
            title = "Craft & Technical Stack",
            subtitle = "Python · SQL · KNIME · GeoPandas · AWS S3",
            onClick = { onNavigate(PortfolioScreen.SKILLS) },
            tag = "quick_nav_skills"
        )
    }
}

@Composable
private fun EditorialChapterLinkRow(
    number: String,
    title: String,
    subtitle: String,
    onClick: () -> Unit,
    tag: String
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 14.dp)
            .testTag(tag),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.weight(1f)
        ) {
            Box(
                modifier = Modifier
                    .clip(CircleShape)
                    .background(SurfaceSand)
                    .padding(horizontal = 9.dp, vertical = 4.dp)
            ) {
                Text(
                    text = number,
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange
                )
            }
            Spacer(modifier = Modifier.width(12.dp))
            Column {
                Text(
                    text = title,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold,
                    color = TextInk
                )
                Text(
                    text = subtitle,
                    fontSize = 11.sp,
                    color = TextLabelMuted
                )
            }
        }
        Icon(
            imageVector = Icons.AutoMirrored.Filled.ArrowForward,
            contentDescription = null,
            tint = AccentOrange,
            modifier = Modifier.size(16.dp)
        )
    }
}

@Composable
fun EditorialChapterHeader(
    number: String,
    stageLabel: String,
    title: String,
    italicAccent: String
) {
    WopSectionBadgeHeader(
        badge = "$number // $stageLabel",
        title = "$title ",
        italicAccent = italicAccent
    )
}

@Composable
fun SectionHeader(title: String, subtitle: String) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Text(
            text = title,
            fontSize = 22.sp,
            fontWeight = FontWeight.ExtraBold,
            color = TextInk
        )
        Text(
            text = subtitle,
            fontSize = 12.sp,
            color = TextMuted
        )
    }
}
