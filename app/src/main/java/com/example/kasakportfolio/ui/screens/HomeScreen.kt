package com.example.kasakportfolio.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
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
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.MenuBook
import androidx.compose.material.icons.filled.OpenInNew
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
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
import com.example.kasakportfolio.ui.theme.TextInk
import com.example.kasakportfolio.ui.theme.TextLabelMuted
import com.example.kasakportfolio.ui.theme.TextMuted
import kotlin.math.cos
import kotlin.math.sin
import kotlinx.coroutines.launch

@Composable
fun HomeScreen(
    onNavigate: (PortfolioScreen) -> Unit,
    onContactClick: () -> Unit,
    onOpenCampusHireDetail: () -> Unit = {},
    touchPoint: Offset? = null,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val listState = rememberLazyListState()
    val coroutineScope = rememberCoroutineScope()

    // Track current visible slide index (0..6) for the 3D PowerPoint / Book Page-Flip Deck Controller
    val currentSlideIndex by remember {
        derivedStateOf { listState.firstVisibleItemIndex.coerceIn(0, 6) }
    }
    var globalFlipPulse by remember { mutableIntStateOf(0) }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(CanvasAlabaster)
    ) {
        // 1. Interactive 3D Holographic Background Canvas (3D Polyhedron + Neural Nodes + Perspective Grid)
        TechHolographic3DBackground(
            slideIndex = currentSlideIndex,
            scrollOffset = listState.firstVisibleItemScrollOffset
        )

        // 2. Scroll-Driven 3D Book Page-Flip / PowerPoint Slide Stream
        LazyColumn(
            state = listState,
            modifier = Modifier
                .fillMaxSize()
                .testTag("home_screen_content")
                .padding(horizontal = 14.dp),
            verticalArrangement = Arrangement.spacedBy(18.dp)
        ) {
            // =========================================================================
            // SLIDE 01 // HERO & 3D AI AUDIT TERMINAL
            // =========================================================================
            item {
                Spacer(modifier = Modifier.height(8.dp))
                BookPageFlip3DSlideCard(
                    slideNumber = "01",
                    slideCode = "SYS-00",
                    slideTitle = "AI & Audit Telemetry Core",
                    externalFlipTrigger = globalFlipPulse
                ) {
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
            }

            // =========================================================================
            // SLIDE 02 // AUD-01 EXPERIENCE & CAG PIPELINES
            // =========================================================================
            item {
                BookPageFlip3DSlideCard(
                    slideNumber = "02",
                    slideCode = "AUD-01",
                    slideTitle = "Experience & CAG Pipelines",
                    externalFlipTrigger = globalFlipPulse
                ) {
                    Column(modifier = Modifier.padding(18.dp)) {
                        AuditSectionHeader(
                            refId = "AUD-01",
                            title = "Experience",
                            meta = "3D CAREER TELEMETRY · 03 ROLES"
                        )
                        Spacer(modifier = Modifier.height(14.dp))

                        val ledgerRows = listOf(
                            AuditExperienceRowData(
                                period = "Sep 2026 – Present",
                                role = "Young Professional",
                                org = "Office of the Comptroller & Auditor General of India (CAG)",
                                scope = "Data analytics, remote audit, anomaly detection, SQL, Python.",
                                badge = "ACTIVE NODE"
                            ),
                            AuditExperienceRowData(
                                period = "Jul – Sep 2026",
                                role = "Software Faculty",
                                org = "Delhi Institute of Computer Science",
                                scope = "Python, ML, DSA, DBMS — trained 150+ engineering students.",
                                badge = "VERIFIED"
                            ),
                            AuditExperienceRowData(
                                period = "Jan – Jul 2026",
                                role = "Data Analytics Intern",
                                org = "Office of the Comptroller & Auditor General of India (CAG)",
                                scope = "KNIME audit workflows, REST APIs for NREGA and GeM, AWS S3 integration.",
                                badge = "VERIFIED"
                            )
                        )

                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(12.dp))
                                .border(1.dp, HairlineDark, RoundedCornerShape(12.dp))
                                .background(Color(0xFFF8FAFC))
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .background(TextInk)
                                    .padding(horizontal = 12.dp, vertical = 9.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text(
                                    text = "PERIOD / ROLE",
                                    fontSize = 9.sp,
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.Bold,
                                    color = Color(0xFF38BDF8),
                                    modifier = Modifier.weight(0.42f)
                                )
                                Text(
                                    text = "ORGANIZATION & SCOPE",
                                    fontSize = 9.sp,
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.Bold,
                                    color = Color.White,
                                    modifier = Modifier.weight(0.58f)
                                )
                            }

                            ledgerRows.forEachIndexed { idx, row ->
                                AuditLedgerExperienceRow(row = row)
                                if (idx < ledgerRows.lastIndex) {
                                    HorizontalDivider(color = HairlineDark, thickness = 1.dp)
                                }
                            }
                        }
                    }
                }
            }

            // =========================================================================
            // SLIDE 03 // AUD-02 PROJECTS & 3D ARCHITECTURE
            // =========================================================================
            item {
                BookPageFlip3DSlideCard(
                    slideNumber = "03",
                    slideCode = "AUD-02",
                    slideTitle = "3D Projects & Architecture",
                    externalFlipTrigger = globalFlipPulse
                ) {
                    Column(modifier = Modifier.padding(18.dp)) {
                        AuditSectionHeader(
                            refId = "AUD-02",
                            title = "Projects",
                            meta = "SYSTEM ARCHITECTURE & PIPELINES"
                        )
                        Spacer(modifier = Modifier.height(14.dp))

                        AuditProjectIndexRow(
                            number = "01",
                            title = "MapMyWork",
                            stack = "Python · GeoPandas · GIS Spatial Telemetry",
                            pipeline = "GeoPandas Engine -> Spatial Clustering -> Interactive Map Pins",
                            summary = "Geospatial workforce mapping application visualizing regional labor distribution.",
                            onClick = {
                                val intent = Intent(
                                    Intent.ACTION_VIEW,
                                    Uri.parse("https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-")
                                )
                                context.startActivity(intent)
                            }
                        )
                        Spacer(modifier = Modifier.height(10.dp))

                        AuditProjectIndexRow(
                            number = "02",
                            title = "CampusHire Analytics",
                            stack = "SQL · Automated Verification · Relational Audit",
                            pipeline = "SQL Schema -> Credential Validator -> Placement Audit Trail",
                            summary = "Placement system with automated candidate verification and analytics.",
                            onClick = onOpenCampusHireDetail
                        )
                        Spacer(modifier = Modifier.height(10.dp))

                        AuditProjectIndexRow(
                            number = "03",
                            title = "Audit Analytics & Data Integration",
                            stack = "KNIME · REST APIs · NREGA & GeM · AWS S3",
                            pipeline = "REST API Ingestion -> KNIME Z-Score Screen -> AWS S3 Lake",
                            summary = "Automated validation workflows and government database integrations.",
                            onClick = { onNavigate(PortfolioScreen.PROJECTS) }
                        )
                    }
                }
            }

            // =========================================================================
            // SLIDE 04 // AUD-03 PUBLICATIONS & INTERACTIVE 3D ROTATING BOOK "HELLO AI"
            // =========================================================================
            item {
                BookPageFlip3DSlideCard(
                    slideNumber = "04",
                    slideCode = "AUD-03",
                    slideTitle = "Publications & 3D Book Hello AI",
                    externalFlipTrigger = globalFlipPulse
                ) {
                    Column(modifier = Modifier.padding(18.dp)) {
                        AuditSectionHeader(
                            refId = "AUD-03",
                            title = "Publications",
                            meta = "INTERACTIVE 3D BOOK · 03 PEER-REVIEWED PAPERS"
                        )
                        Spacer(modifier = Modifier.height(14.dp))

                        // Interactive 3D Rotating Book "Hello AI"
                        Interactive3DBookFeatureBlock(
                            onOpenAmazon = {
                                val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://www.amazon.in/dp/9999331718"))
                                context.startActivity(intent)
                            }
                        )

                        Spacer(modifier = Modifier.height(16.dp))
                        HorizontalDivider(color = HairlineDark, thickness = 1.dp)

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
                            if (index < PortfolioDataSource.milestones.lastIndex) {
                                HorizontalDivider(color = HairlineDark, thickness = 1.dp)
                            }
                        }
                    }
                }
            }

            // =========================================================================
            // SLIDE 05 // AUD-04 NEURAL & DATA SKILLS MATRIX
            // =========================================================================
            item {
                BookPageFlip3DSlideCard(
                    slideNumber = "05",
                    slideCode = "AUD-04",
                    slideTitle = "Neural & Data Skills Matrix",
                    externalFlipTrigger = globalFlipPulse
                ) {
                    Column(modifier = Modifier.padding(18.dp)) {
                        AuditSectionHeader(
                            refId = "AUD-04",
                            title = "Skills",
                            meta = "TECHNICAL CAPABILITY TELEMETRY"
                        )
                        Spacer(modifier = Modifier.height(14.dp))
                        AuditSkillsTable()
                    }
                }
            }

            // =========================================================================
            // SLIDE 06 // AUD-05 EDUCATION & GATE 2026 / UGC NET
            // =========================================================================
            item {
                BookPageFlip3DSlideCard(
                    slideNumber = "06",
                    slideCode = "AUD-05",
                    slideTitle = "Education & National Exams",
                    externalFlipTrigger = globalFlipPulse
                ) {
                    Column(modifier = Modifier.padding(18.dp)) {
                        AuditSectionHeader(
                            refId = "AUD-05",
                            title = "Education",
                            meta = "ACADEMIC & COMPETITIVE EXAM RECORD"
                        )
                        Spacer(modifier = Modifier.height(14.dp))

                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(12.dp))
                                .border(1.dp, HairlineDark, RoundedCornerShape(12.dp))
                                .background(Color(0xFFF8FAFC))
                                .padding(16.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = "DEGREE // 2022 – 2026 · 94.5%",
                                    fontSize = 10.sp,
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.Bold,
                                    color = AccentOrange
                                )
                                TechVerifiedChip(text = "VERIFIED · 94.5%", highlighted = true)
                            }
                            Spacer(modifier = Modifier.height(8.dp))
                            Text(
                                text = "B.Tech, Artificial Intelligence & Data Science",
                                fontSize = 21.sp,
                                fontFamily = FontFamily.SansSerif,
                                fontWeight = FontWeight.ExtraBold,
                                color = TextInk
                            )
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = "Qualified GATE 2026 (AI & Data Science) and UGC NET (Computer Science).",
                                fontSize = 14.sp,
                                fontFamily = FontFamily.SansSerif,
                                color = TextMuted
                            )
                        }
                    }
                }
            }

            // =========================================================================
            // SLIDE 07 // AUD-06 COMMAND DISPATCH & SIGN-OFF
            // =========================================================================
            item {
                BookPageFlip3DSlideCard(
                    slideNumber = "07",
                    slideCode = "AUD-06",
                    slideTitle = "Command Dispatch & Sign-Off",
                    externalFlipTrigger = globalFlipPulse
                ) {
                    Column(modifier = Modifier.padding(18.dp)) {
                        AuditSectionHeader(
                            refId = "AUD-06",
                            title = "Contact",
                            meta = "DIRECT TERMINAL DISPATCH"
                        )
                        Spacer(modifier = Modifier.height(14.dp))

                        // Dark Sapphire Terminal Contact Box
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(14.dp))
                                .background(TextInk)
                                .padding(18.dp)
                        ) {
                            Text(
                                text = "OFFICIAL INQUIRY CHANNEL // READY",
                                fontSize = 10.sp,
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.Bold,
                                color = Color(0xFF38BDF8)
                            )
                            Spacer(modifier = Modifier.height(8.dp))
                            Text(
                                text = "Direct correspondence for audit analytics, data engineering, and ML research:",
                                fontSize = 14.sp,
                                color = Color(0xFFCBD5E1),
                                lineHeight = 20.sp
                            )
                            Spacer(modifier = Modifier.height(10.dp))
                            Text(
                                text = "arorakasak2005@gmail.com",
                                fontSize = 18.sp,
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.Bold,
                                color = Color(0xFF38BDF8),
                                textDecoration = TextDecoration.Underline,
                                modifier = Modifier.clickable {
                                    val intent = Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:arorakasak2005@gmail.com"))
                                    context.startActivity(Intent.createChooser(intent, "Send Email"))
                                }
                            )
                        }

                        Spacer(modifier = Modifier.height(18.dp))
                        QuickNavigationRow(onNavigate = onNavigate)

                        Spacer(modifier = Modifier.height(18.dp))
                        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
                        Spacer(modifier = Modifier.height(12.dp))

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "Prepared by Kasak, 2026",
                                fontSize = 12.sp,
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.Bold,
                                color = TextInk
                            )
                            Text(
                                text = "3D SLIDE DECK v2.6",
                                fontSize = 10.sp,
                                fontFamily = FontFamily.Monospace,
                                color = AccentOrange,
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                }
                Spacer(modifier = Modifier.height(84.dp))
            }
        }

        // 3. Floating 3D Book Page-Flip / PowerPoint Slide Presenter Bar (Bottom-Left)
        Row(
            modifier = Modifier
                .align(Alignment.BottomStart)
                .padding(start = 16.dp, bottom = 18.dp)
                .clip(RoundedCornerShape(12.dp))
                .background(TextInk)
                .border(1.dp, Color(0xFF6366F1), RoundedCornerShape(12.dp))
                .padding(horizontal = 10.dp, vertical = 7.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(26.dp)
                    .clip(RoundedCornerShape(6.dp))
                    .background(Color(0xFF1E293B))
                    .clickable {
                        val prev = (currentSlideIndex - 1).coerceAtLeast(0)
                        globalFlipPulse += 1
                        coroutineScope.launch {
                            listState.animateScrollToItem(prev)
                        }
                    },
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = "Previous 3D Slide",
                    tint = Color.White,
                    modifier = Modifier.size(14.dp)
                )
            }

            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = Icons.Default.MenuBook,
                    contentDescription = null,
                    tint = Color(0xFF38BDF8),
                    modifier = Modifier.size(13.dp)
                )
                Spacer(modifier = Modifier.width(5.dp))
                Text(
                    text = "PAGE 0${currentSlideIndex + 1}/07",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF38BDF8)
                )
            }

            Box(
                modifier = Modifier
                    .clip(RoundedCornerShape(6.dp))
                    .background(
                        Brush.horizontalGradient(
                            colors = listOf(AccentOrange, AccentMustard)
                        )
                    )
                    .clickable {
                        val next = (currentSlideIndex + 1).coerceAtMost(6)
                        globalFlipPulse += 1
                        coroutineScope.launch {
                            listState.animateScrollToItem(next)
                        }
                    }
                    .padding(horizontal = 8.dp, vertical = 5.dp),
                contentAlignment = Alignment.Center
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = "FLIP PAGE",
                        fontSize = 9.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.ExtraBold,
                        color = Color.White
                    )
                    Spacer(modifier = Modifier.width(3.dp))
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                        contentDescription = "Flip to next 3D slide",
                        tint = Color.White,
                        modifier = Modifier.size(12.dp)
                    )
                }
            }
        }
    }
}

/**
 * Wraps each section in a 3D Book-Page / PowerPoint Slide Deck card that physically flips in 3D
 * (`rotationY` around the left book spine) as it scrolls into/out of view or when the user taps
 * the "3D FLIP PAGE" button.
 */
@Composable
private fun BookPageFlip3DSlideCard(
    slideNumber: String,
    slideCode: String,
    slideTitle: String,
    externalFlipTrigger: Int = 0,
    content: @Composable () -> Unit
) {
    var scrollFlipAngleY by remember { mutableStateOf(0f) }
    var scrollTiltX by remember { mutableStateOf(0f) }
    val manualFlipAnim = remember { Animatable(0f) }
    val coroutineScope = rememberCoroutineScope()

    LaunchedEffect(externalFlipTrigger) {
        if (externalFlipTrigger > 0) {
            manualFlipAnim.snapTo(0f)
            manualFlipAnim.animateTo(
                targetValue = -56f,
                animationSpec = tween(220, easing = FastOutSlowInEasing)
            )
            manualFlipAnim.animateTo(
                targetValue = 0f,
                animationSpec = tween(380, easing = FastOutSlowInEasing)
            )
        }
    }

    val combinedRotationY = (scrollFlipAngleY + manualFlipAnim.value).coerceIn(-72f, 65f)

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .onGloballyPositioned { coords ->
                val yInRoot = coords.positionInRoot().y
                val height = coords.size.height.toFloat().coerceAtLeast(1f)
                // Calculate scroll-driven 3D page flip angle when entering from bottom or leaving at top
                scrollFlipAngleY = when {
                    yInRoot > 950f -> -((yInRoot - 950f) / 650f).coerceIn(0f, 1f) * 48f
                    yInRoot + height < 360f -> ((360f - (yInRoot + height)) / 480f).coerceIn(0f, 1f) * 42f
                    else -> 0f
                }
                scrollTiltX = when {
                    yInRoot > 950f -> ((yInRoot - 950f) / 650f).coerceIn(0f, 1f) * 8f
                    else -> 0f
                }
            }
    ) {
        // Underlying Stacked Book Pages for 3D Deck Depth
        Box(
            modifier = Modifier
                .matchParentSize()
                .offset(x = 6.dp, y = 6.dp)
                .clip(RoundedCornerShape(18.dp))
                .background(Color(0xFFE0E7FF))
                .border(1.dp, Color(0xFFA5B4FC), RoundedCornerShape(18.dp))
        )

        // Active 3D Book Page Leaf
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .graphicsLayer {
                    transformOrigin = TransformOrigin(0f, 0.5f) // Left book-spine hinge
                    rotationY = combinedRotationY
                    rotationX = scrollTiltX
                    cameraDistance = 18f * density
                }
                .clip(RoundedCornerShape(18.dp))
                .background(SurfaceCream)
                .border(1.5.dp, Color(0xFFC7D2FE), RoundedCornerShape(18.dp))
        ) {
            // Top PowerPoint / 3D Slide Deck Header Bar
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(TextInk)
                    .padding(horizontal = 14.dp, vertical = 10.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(5.dp))
                            .background(Color(0xFF312E81))
                            .border(1.dp, Color(0xFF6366F1), RoundedCornerShape(5.dp))
                            .padding(horizontal = 6.dp, vertical = 2.dp)
                    ) {
                        Text(
                            text = "SLIDE $slideNumber / 07",
                            fontSize = 9.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            color = Color(0xFF38BDF8)
                        )
                    }
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = "$slideCode — $slideTitle",
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.SemiBold,
                        color = Color(0xFFE2E8F0)
                    )
                }

                // Manual 3D Page-Flip Trigger Button on Every Slide
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(6.dp))
                        .background(Color(0xFF0E7490))
                        .clickable {
                            coroutineScope.launch {
                                manualFlipAnim.snapTo(0f)
                                manualFlipAnim.animateTo(
                                    targetValue = -64f,
                                    animationSpec = tween(240, easing = FastOutSlowInEasing)
                                )
                                manualFlipAnim.animateTo(
                                    targetValue = 0f,
                                    animationSpec = tween(420, easing = FastOutSlowInEasing)
                                )
                            }
                        }
                        .padding(horizontal = 8.dp, vertical = 4.dp)
                ) {
                    Text(
                        text = "3D FLIP ↻",
                        fontSize = 9.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                }
            }

            // Main Slide Body Content
            content()

            // Bottom Folio Spine Bar
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(Color(0xFFF1F5F9))
                    .padding(horizontal = 14.dp, vertical = 7.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "KASAK // 3D AI & DATA FOLIO",
                    fontSize = 9.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextLabelMuted
                )
                Text(
                    text = "FOLIO PAGE $slideNumber ➔ SCROLL TO FLIP",
                    fontSize = 9.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange
                )
            }
        }
    }
}

/**
 * Interactive 3D Holographic Background Canvas rendering a rotating 3D wireframe polyhedron
 * and perspective telemetry grid.
 */
@Composable
private fun TechHolographic3DBackground(
    slideIndex: Int,
    scrollOffset: Int
) {
    val infiniteTransition = rememberInfiniteTransition(label = "holo_3d_rotation")
    val angle by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = (2 * Math.PI).toFloat(),
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 18000, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "polyhedron_angle"
    )

    Canvas(modifier = Modifier.fillMaxSize()) {
        // Subtle 3D grid lines
        val step = 36.dp.toPx()
        val gridColor = Color(0x144F46E5)
        var x = 0f
        while (x < size.width) {
            drawLine(
                color = gridColor,
                start = Offset(x, 0f),
                end = Offset(x, size.height),
                strokeWidth = 1f
            )
            x += step
        }
        var y = 0f
        while (y < size.height) {
            drawLine(
                color = gridColor,
                start = Offset(0f, y),
                end = Offset(size.width, y),
                strokeWidth = 1f
            )
            y += step
        }

        // 3D Rotating Wireframe Octahedron in top-right background
        val cx = size.width * 0.84f
        val cy = size.height * 0.18f
        val r = 56.dp.toPx()
        val rot = angle + slideIndex * 0.45f + scrollOffset * 0.002f

        val verts = listOf(
            Triple(0f, 1f, 0f),
            Triple(0f, -1f, 0f),
            Triple(1f, 0f, 0f),
            Triple(-1f, 0f, 0f),
            Triple(0f, 0f, 1f),
            Triple(0f, 0f, -1f)
        ).map { (vx, vy, vz) ->
            val x1 = vx * cos(rot) - vz * sin(rot)
            val z1 = vz * cos(rot) + vx * sin(rot)
            val y2 = vy * cos(rot * 0.6f) - z1 * sin(rot * 0.6f)
            Offset(cx + x1 * r, cy + y2 * r)
        }

        val edges = listOf(
            0 to 2, 0 to 3, 0 to 4, 0 to 5,
            1 to 2, 1 to 3, 1 to 4, 1 to 5,
            2 to 4, 4 to 3, 3 to 5, 5 to 2
        )
        edges.forEach { (i, j) ->
            drawLine(
                color = Color(0x3806B6D4),
                start = verts[i],
                end = verts[j],
                strokeWidth = 1.5.dp.toPx()
            )
        }
        verts.forEach { pt ->
            drawCircle(
                color = Color(0x664F46E5),
                radius = 3.dp.toPx(),
                center = pt
            )
        }
    }
}

@Composable
private fun AuditSectionHeader(
    refId: String,
    title: String,
    meta: String
) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(6.dp))
                        .background(Color(0xFFEEF2FF))
                        .border(1.dp, Color(0xFFC7D2FE), RoundedCornerShape(6.dp))
                        .padding(horizontal = 8.dp, vertical = 3.dp)
                ) {
                    Text(
                        text = refId,
                        fontSize = 11.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = AccentOrange
                    )
                }
                Spacer(modifier = Modifier.width(10.dp))
                Text(
                    text = title,
                    fontSize = 26.sp,
                    fontFamily = FontFamily.SansSerif,
                    fontWeight = FontWeight.ExtraBold,
                    color = TextInk
                )
            }
        }
        Spacer(modifier = Modifier.height(3.dp))
        Text(
            text = meta,
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            color = TextLabelMuted,
            letterSpacing = 1.sp
        )
    }
}

@Composable
private fun TechVerifiedChip(text: String = "VERIFIED", highlighted: Boolean = false) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(6.dp))
            .background(if (highlighted) Color(0xFFE0F2FE) else Color(0xFFEEF2FF))
            .border(
                1.dp,
                if (highlighted) AccentMustard else AccentOrange,
                RoundedCornerShape(6.dp)
            )
            .padding(horizontal = 7.dp, vertical = 3.dp)
    ) {
        Text(
            text = text,
            fontSize = 9.sp,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.Bold,
            color = if (highlighted) Color(0xFF0369A1) else AccentOrange,
            letterSpacing = 1.sp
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
            .padding(18.dp)
            .testTag("hero_card")
    ) {
        // Live System Node Status Header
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
                        .background(Color(0xFF10B981))
                )
                Spacer(modifier = Modifier.width(6.dp))
                Text(
                    text = "NODE // CAG-DA-2026",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange
                )
            }
            TechVerifiedChip(text = "3D TELEMETRY ONLINE", highlighted = true)
        }

        Spacer(modifier = Modifier.height(14.dp))

        // Large Bold Tech Headline "Kasak."
        Text(
            text = buildAnnotatedString {
                append("Kasak")
                withStyle(SpanStyle(color = AccentMustard)) {
                    append(".")
                }
            },
            fontSize = 56.sp,
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.ExtraBold,
            color = TextInk,
            lineHeight = 56.sp,
            letterSpacing = (-1.5).sp
        )

        Spacer(modifier = Modifier.height(8.dp))

        // Positioning Line: "I turn messy data into audit-ready insight."
        Text(
            text = buildAnnotatedString {
                append("I turn messy data into ")
                withStyle(
                    SpanStyle(
                        color = AccentOrange,
                        textDecoration = TextDecoration.Underline,
                        fontWeight = FontWeight.ExtraBold
                    )
                ) {
                    append("audit-ready")
                }
                append(" insight.")
            },
            fontSize = 23.sp,
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.Bold,
            color = TextInk,
            lineHeight = 29.sp
        )

        Spacer(modifier = Modifier.height(10.dp))

        Text(
            text = "AI & Data Science graduate working in data analytics and remote audit at the Office of the Comptroller & Auditor General of India (CAG). Published ML author and researcher.",
            fontSize = 15.sp,
            fontFamily = FontFamily.SansSerif,
            color = TextMuted,
            lineHeight = 23.sp
        )

        Spacer(modifier = Modifier.height(14.dp))

        // 3D Tech Metric Cards
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            LedgerMetricCell(
                code = "01 // B.TECH",
                value = "94.5%",
                label = "AI & DATA SCI",
                modifier = Modifier.weight(1f)
            )
            LedgerMetricCell(
                code = "02 // EXAMS",
                value = "GATE/NET",
                label = "QUALIFIED 2026",
                modifier = Modifier.weight(1f)
            )
            LedgerMetricCell(
                code = "03 // WORKS",
                value = "04",
                label = "1 BOOK · 3 PAPERS",
                modifier = Modifier.weight(1f)
            )
        }

        Spacer(modifier = Modifier.height(16.dp))

        // 3D Dark Sapphire Telemetry Terminal + Fig. 1 Anomaly Detection Chart
        AnomalySampleFigureCard()

        Spacer(modifier = Modifier.height(16.dp))

        // Primary Action Buttons
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .clip(RoundedCornerShape(10.dp))
                    .background(
                        Brush.horizontalGradient(
                            colors = listOf(AccentOrange, AccentMustard)
                        )
                    )
                    .clickable(onClick = onGetInTouch)
                    .padding(horizontal = 14.dp, vertical = 10.dp)
                    .testTag("btn_get_in_touch")
            ) {
                Text(
                    text = "CONTACT TERMINAL",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = Color.White,
                    letterSpacing = 0.8.sp
                )
            }

            Box(
                modifier = Modifier
                    .clip(RoundedCornerShape(10.dp))
                    .border(1.dp, TextInk, RoundedCornerShape(10.dp))
                    .clickable(onClick = onSeeMyWork)
                    .padding(horizontal = 14.dp, vertical = 10.dp)
                    .testTag("btn_see_my_work")
            ) {
                Text(
                    text = "3D PROJECTS",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = TextInk,
                    letterSpacing = 0.8.sp
                )
            }

            Text(
                text = "RESUME PDF ↗",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange,
                modifier = Modifier
                    .clickable(onClick = onDownloadResume)
                    .padding(vertical = 6.dp)
                    .testTag("btn_download_resume")
            )
        }
    }
}

@Composable
private fun LedgerMetricCell(
    code: String,
    value: String,
    label: String,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(10.dp))
            .background(Color(0xFFF8FAFC))
            .border(1.dp, Color(0xFFC7D2FE), RoundedCornerShape(10.dp))
            .padding(10.dp)
    ) {
        Text(
            text = code,
            fontSize = 9.sp,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.Bold,
            color = AccentOrange
        )
        Spacer(modifier = Modifier.height(2.dp))
        Text(
            text = value,
            fontSize = 18.sp,
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.ExtraBold,
            color = TextInk
        )
        Text(
            text = label,
            fontSize = 8.sp,
            fontFamily = FontFamily.Monospace,
            color = TextMuted
        )
    }
}

@Composable
private fun AnomalySampleFigureCard() {
    val bars = listOf(
        Triple("B01", 0.34f, false),
        Triple("B02", 0.42f, false),
        Triple("B03", 0.29f, false),
        Triple("B04", 0.46f, false),
        Triple("B05", 0.94f, true),
        Triple("B06", 0.38f, false),
        Triple("B07", 0.31f, false)
    )

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(TextInk)
            .border(1.dp, Color(0xFF4F46E5), RoundedCornerShape(14.dp))
            .padding(14.dp)
    ) {
        // Terminal Window Controls + Script Name
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(modifier = Modifier.size(7.dp).clip(CircleShape).background(Color(0xFFF43F5E)))
                Spacer(modifier = Modifier.width(5.dp))
                Box(modifier = Modifier.size(7.dp).clip(CircleShape).background(Color(0xFFF59E0B)))
                Spacer(modifier = Modifier.width(5.dp))
                Box(modifier = Modifier.size(7.dp).clip(CircleShape).background(Color(0xFF10B981)))
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = "cag_audit_pipeline.py — Fig. 1",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF38BDF8)
                )
            }
            Text(
                text = "Z > 2.5σ",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = Color(0xFFFBBF24)
            )
        }

        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = ">>> knime_etl.scan_procurement('GeM_NREGA_2026') -> [1 OUTLIER]",
            fontSize = 9.sp,
            fontFamily = FontFamily.Monospace,
            color = Color(0xFF34D399)
        )
        Spacer(modifier = Modifier.height(10.dp))

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(122.dp)
        ) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                val thresholdY = size.height * 0.28f
                drawLine(
                    color = Color(0xFFF43F5E),
                    start = Offset(0f, thresholdY),
                    end = Offset(size.width, thresholdY),
                    strokeWidth = 1.dp.toPx(),
                    pathEffect = PathEffect.dashPathEffect(floatArrayOf(10f, 8f), 0f)
                )
            }

            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(top = 10.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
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
                                    .clip(RoundedCornerShape(4.dp))
                                    .background(Color(0xFFFBBF24))
                                    .padding(horizontal = 4.dp, vertical = 1.dp)
                            ) {
                                Text(
                                    text = "3.8σ",
                                    fontSize = 8.sp,
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.ExtraBold,
                                    color = TextInk
                                )
                            }
                            Spacer(modifier = Modifier.height(3.dp))
                        }

                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .fillMaxHeight(ratio * 0.76f)
                                .clip(RoundedCornerShape(topStart = 4.dp, topEnd = 4.dp))
                                .background(
                                    if (isOutlier) {
                                        Brush.verticalGradient(
                                            colors = listOf(Color(0xFFFDE047), Color(0xFFF59E0B))
                                        )
                                    } else {
                                        Brush.verticalGradient(
                                            colors = listOf(Color(0xFF38BDF8), Color(0xFF4F46E5))
                                        )
                                    }
                                )
                        )

                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = id,
                            fontSize = 9.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = if (isOutlier) FontWeight.Bold else FontWeight.Normal,
                            color = if (isOutlier) Color(0xFFFBBF24) else Color(0xFF94A3B8)
                        )
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = "Fig. 1 — Anomaly detection, sample: Batch B05 flagged at 3.8σ variance via automated SQL & KNIME validation pipeline.",
            fontSize = 9.sp,
            fontFamily = FontFamily.Monospace,
            color = Color(0xFFCBD5E1),
            lineHeight = 13.sp
        )
    }
}

private data class AuditExperienceRowData(
    val period: String,
    val role: String,
    val org: String,
    val scope: String,
    val badge: String
)

@Composable
private fun AuditLedgerExperienceRow(row: AuditExperienceRowData) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(12.dp),
        horizontalArrangement = Arrangement.spacedBy(12.dp),
        verticalAlignment = Alignment.Top
    ) {
        Column(modifier = Modifier.weight(0.42f)) {
            Text(
                text = row.period.uppercase(),
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = row.role,
                fontSize = 16.sp,
                fontFamily = FontFamily.SansSerif,
                fontWeight = FontWeight.ExtraBold,
                color = TextInk
            )
            Spacer(modifier = Modifier.height(4.dp))
            TechVerifiedChip(text = row.badge, highlighted = row.badge.contains("ACTIVE"))
        }

        Column(modifier = Modifier.weight(0.58f)) {
            Text(
                text = row.org.uppercase(),
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.SemiBold,
                color = TextInk,
                lineHeight = 14.sp
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = row.scope,
                fontSize = 13.sp,
                fontFamily = FontFamily.SansSerif,
                color = TextMuted,
                lineHeight = 19.sp
            )
        }
    }
}

@Composable
private fun AuditProjectIndexRow(
    number: String,
    title: String,
    stack: String,
    pipeline: String,
    summary: String,
    onClick: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(12.dp))
            .background(Color(0xFFF8FAFC))
            .border(1.dp, Color(0xFFC7D2FE), RoundedCornerShape(12.dp))
            .clickable(onClick = onClick)
            .padding(14.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(5.dp))
                        .background(TextInk)
                        .padding(horizontal = 7.dp, vertical = 2.dp)
                ) {
                    Text(
                        text = "SYS-$number",
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF38BDF8)
                    )
                }
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = title,
                    fontSize = 19.sp,
                    fontFamily = FontFamily.SansSerif,
                    fontWeight = FontWeight.ExtraBold,
                    color = TextInk
                )
            }
            Icon(
                imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                contentDescription = "Inspect $title",
                tint = AccentOrange,
                modifier = Modifier.size(18.dp)
            )
        }

        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = summary,
            fontSize = 14.sp,
            fontFamily = FontFamily.SansSerif,
            color = TextMuted,
            lineHeight = 20.sp
        )

        Spacer(modifier = Modifier.height(8.dp))
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(6.dp))
                .background(TextInk)
                .padding(horizontal = 10.dp, vertical = 6.dp)
        ) {
            Text(
                text = "PIPELINE: $pipeline",
                fontSize = 9.sp,
                fontFamily = FontFamily.Monospace,
                color = Color(0xFF38BDF8)
            )
        }

        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = stack.uppercase(),
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.Bold,
            color = AccentOrange
        )
    }
}

@Composable
private fun Interactive3DBookFeatureBlock(onOpenAmazon: () -> Unit) {
    var bookTilted by remember { mutableStateOf(false) }
    val bookRotationY by animateFloatAsState(
        targetValue = if (bookTilted) -32f else -14f,
        animationSpec = tween(500, easing = FastOutSlowInEasing),
        label = "3d_book_rotation"
    )

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(TextInk)
            .border(1.dp, Color(0xFF6366F1), RoundedCornerShape(14.dp))
            .padding(16.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "PUB-01 · 3D INTERACTIVE MONOGRAPH",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF38BDF8)
            )
            Box(
                modifier = Modifier
                    .clip(RoundedCornerShape(6.dp))
                    .background(Color(0xFF1E293B))
                    .clickable { bookTilted = !bookTilted }
                    .padding(horizontal = 8.dp, vertical = 3.dp)
            ) {
                Text(
                    text = if (bookTilted) "RESET 3D BOOK ↻" else "ROTATE 3D BOOK ↻",
                    fontSize = 9.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFFFBBF24)
                )
            }
        }

        Spacer(modifier = Modifier.height(14.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // 3D Rotatable Book Cover Block in Ink Color (#111827) with 3D Page Edge
            Box(
                modifier = Modifier
                    .clickable { bookTilted = !bookTilted }
            ) {
                // White Layered Book Pages on Right Edge
                Box(
                    modifier = Modifier
                        .width(126.dp)
                        .height(156.dp)
                        .offset(x = 5.dp, y = 4.dp)
                        .clip(RoundedCornerShape(topEnd = 8.dp, bottomEnd = 8.dp))
                        .background(Color(0xFFE2E8F0))
                )

                Column(
                    modifier = Modifier
                        .width(126.dp)
                        .height(156.dp)
                        .graphicsLayer {
                            rotationY = bookRotationY
                            rotationX = 5f
                            cameraDistance = 14f * density
                        }
                        .clip(RoundedCornerShape(topEnd = 8.dp, bottomEnd = 8.dp))
                        .background(Color(0xFF111827))
                        .border(1.5.dp, Color(0xFF38BDF8), RoundedCornerShape(topEnd = 8.dp, bottomEnd = 8.dp))
                        .padding(12.dp),
                    verticalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = "3D MONOGRAPH",
                        fontSize = 8.sp,
                        fontFamily = FontFamily.Monospace,
                        color = Color(0xFF38BDF8)
                    )
                    Column {
                        Text(
                            text = "Hello AI",
                            fontSize = 22.sp,
                            fontFamily = FontFamily.SansSerif,
                            fontWeight = FontWeight.ExtraBold,
                            color = Color.White
                        )
                        Text(
                            text = "A Friendly Introduction to Machine Learning",
                            fontSize = 9.sp,
                            fontFamily = FontFamily.SansSerif,
                            color = Color(0xFFCBD5E1),
                            lineHeight = 12.sp
                        )
                    }
                    Text(
                        text = "Eliva Press, ISBN 9999331718",
                        fontSize = 8.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFFFBBF24),
                        lineHeight = 11.sp
                    )
                }
            }

            // Right Monograph Details
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Hello AI: A Friendly Introduction to Machine Learning",
                    fontSize = 18.sp,
                    fontFamily = FontFamily.SansSerif,
                    fontWeight = FontWeight.ExtraBold,
                    color = Color.White,
                    lineHeight = 23.sp
                )
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Eliva Press, ISBN 9999331718 · Author: Kasak",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = Color(0xFF94A3B8)
                )
                Spacer(modifier = Modifier.height(10.dp))
                Text(
                    text = "AMAZON CATALOG (ISBN 9999331718) ↗",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF38BDF8),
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
        Triple("Languages", "Python · SQL · R · Java", 0.96f),
        Triple("Analytics & BI", "KNIME · Power BI · Data Validation · ETL", 0.95f),
        Triple("ML & AI", "Machine Learning · OpenCV · GeoPandas", 0.92f),
        Triple("Data & Cloud", "AWS S3 · MySQL · REST APIs", 0.90f)
    )

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        groups.forEachIndexed { idx, (category, tools, progress) ->
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(10.dp))
                    .background(Color(0xFFF8FAFC))
                    .border(1.dp, Color(0xFFC7D2FE), RoundedCornerShape(10.dp))
                    .padding(12.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "CAT-0${idx + 1} // ${category.uppercase()}",
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = AccentOrange
                    )
                    Text(
                        text = "${(progress * 100).toInt()}%",
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = AccentMustard
                    )
                }
                Spacer(modifier = Modifier.height(6.dp))
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(5.dp)
                        .clip(RoundedCornerShape(3.dp))
                        .background(Color(0xFFE2E8F0))
                ) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth(progress)
                            .fillMaxHeight()
                            .background(
                                Brush.horizontalGradient(
                                    colors = listOf(AccentOrange, AccentMustard)
                                )
                            )
                    )
                }
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = tools,
                    fontSize = 13.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.SemiBold,
                    color = TextInk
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
            .clickable(onClick = onClick)
            .padding(vertical = 12.dp)
            .testTag("milestone_card_${milestone.id}"),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.Top
    ) {
        Text(
            text = "PUB-$indexNumber",
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.Bold,
            color = AccentOrange,
            modifier = Modifier.width(52.dp)
        )

        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = milestone.highlight,
                fontSize = 16.sp,
                fontFamily = FontFamily.SansSerif,
                fontWeight = FontWeight.Bold,
                color = TextInk,
                lineHeight = 21.sp
            )
            Spacer(modifier = Modifier.height(3.dp))
            Text(
                text = milestone.caption,
                fontSize = 12.sp,
                fontFamily = FontFamily.Monospace,
                color = TextMuted,
                lineHeight = 17.sp
            )
            Spacer(modifier = Modifier.height(6.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                milestone.tags.forEach { tag ->
                    Text(
                        text = tag.uppercase(),
                        fontSize = 9.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = AccentOrange
                    )
                }
            }
        }

        Spacer(modifier = Modifier.width(8.dp))

        Column(horizontalAlignment = Alignment.End) {
            TechVerifiedChip(text = "VERIFIED")
            if (milestone.linkUrl != null) {
                Spacer(modifier = Modifier.height(8.dp))
                Icon(
                    imageVector = Icons.Default.OpenInNew,
                    contentDescription = "Open publication",
                    tint = AccentOrange,
                    modifier = Modifier.size(14.dp)
                )
            }
        }
    }
}

@Composable
fun QuickNavigationRow(onNavigate: (PortfolioScreen) -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(12.dp))
            .border(1.dp, Color(0xFFC7D2FE), RoundedCornerShape(12.dp))
            .background(Color(0xFFF8FAFC))
    ) {
        EditorialChapterLinkRow(
            number = "SLIDE 02",
            title = "Experience & CAG Telemetry",
            subtitle = "CAG · DICS · Internships",
            onClick = { onNavigate(PortfolioScreen.EXPERIENCE) },
            tag = "quick_nav_experience"
        )
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        EditorialChapterLinkRow(
            number = "SLIDE 03",
            title = "3D Projects Architecture",
            subtitle = "MapMyWork · CampusHire · Audit Analytics",
            onClick = { onNavigate(PortfolioScreen.PROJECTS) },
            tag = "quick_nav_projects"
        )
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        EditorialChapterLinkRow(
            number = "SLIDE 05",
            title = "Neural & Data Skills Matrix",
            subtitle = "Languages · Analytics & BI · ML & AI · Cloud",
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
            .padding(horizontal = 14.dp, vertical = 12.dp)
            .testTag(tag),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.weight(1f)
        ) {
            Text(
                text = number,
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange
            )
            Spacer(modifier = Modifier.width(12.dp))
            Column {
                Text(
                    text = title,
                    fontSize = 15.sp,
                    fontFamily = FontFamily.SansSerif,
                    fontWeight = FontWeight.Bold,
                    color = TextInk
                )
                Text(
                    text = subtitle,
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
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
    Column(modifier = Modifier.fillMaxWidth()) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Icon(
                imageVector = Icons.Default.AutoAwesome,
                contentDescription = null,
                tint = AccentMustard,
                modifier = Modifier.size(14.dp)
            )
            Spacer(modifier = Modifier.width(6.dp))
            Text(
                text = "SLIDE $number — $stageLabel",
                fontSize = 11.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange,
                letterSpacing = 1.4.sp
            )
        }
        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = buildAnnotatedString {
                append("$title ")
                withStyle(
                    SpanStyle(
                        color = AccentOrange,
                        fontStyle = FontStyle.Italic
                    )
                ) {
                    append(italicAccent)
                }
            },
            fontSize = 30.sp,
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.ExtraBold,
            color = TextInk
        )
    }
}

@Composable
fun SectionHeader(title: String, subtitle: String) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Text(
            text = title,
            fontSize = 22.sp,
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.ExtraBold,
            color = TextInk
        )
        Text(
            text = subtitle,
            fontSize = 11.sp,
            fontFamily = FontFamily.Monospace,
            color = TextMuted
        )
    }
}
