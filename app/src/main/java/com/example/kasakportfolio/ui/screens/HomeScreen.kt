package com.example.kasakportfolio.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.Image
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
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.Mail
import androidx.compose.material.icons.filled.OpenInNew
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.R
import com.example.kasakportfolio.model.MilestoneItem
import com.example.kasakportfolio.model.PortfolioDataSource
import com.example.kasakportfolio.model.ProjectItem
import com.example.kasakportfolio.model.WorkExperience
import com.example.kasakportfolio.ui.components.AuditUniverseBackdrop
import com.example.kasakportfolio.ui.components.BookPageFlipShowcase
import com.example.kasakportfolio.ui.components.PortfolioScreen
import com.example.kasakportfolio.ui.theme.AccentOrange
import com.example.kasakportfolio.ui.theme.AccentTeal
import com.example.kasakportfolio.ui.theme.CanvasAlabaster
import com.example.kasakportfolio.ui.theme.HairlineDark
import com.example.kasakportfolio.ui.theme.SurfaceDark
import com.example.kasakportfolio.ui.theme.SurfaceElevatedDark
import com.example.kasakportfolio.ui.theme.TextInk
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
    val listState = rememberLazyListState()

    val scrollProgress by remember {
        derivedStateOf {
            val idx = listState.firstVisibleItemIndex
            val offset = listState.firstVisibleItemScrollOffset
            ((idx * 450f + offset) / 4800f).coerceIn(0f, 1f)
        }
    }

    val stageLabel by remember {
        derivedStateOf {
            when {
                scrollProgress < 0.20f -> "STAGE 00 // CHAOS TELEMETRY"
                scrollProgress < 0.45f -> "STAGE 01 // VALIDATED LEDGER"
                scrollProgress < 0.72f -> "STAGE 02 // 3D EXHIBITION FRAMES"
                else -> "STAGE 03 // AUDIT-READY HORIZON"
            }
        }
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(CanvasAlabaster)
    ) {
        // Live Scroll-Driven & Touch-Interactive 3D Geometric Backdrop
        AuditUniverseBackdrop(
            scrollProgress = scrollProgress,
            touchPoint = touchPoint
        )

        LazyColumn(
            state = listState,
            modifier = Modifier
                .fillMaxSize()
                .testTag("home_screen_content")
                .padding(horizontal = 20.dp),
            verticalArrangement = Arrangement.spacedBy(40.dp)
        ) {
            // 0. HERO SECTION
            item {
                Spacer(modifier = Modifier.height(6.dp))
                EditorialHeroSection(
                    stageLabel = stageLabel,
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

            // OPEN ARCHITECTURAL BENCHMARKS RIBBON
            item {
                OpenBenchmarksRibbon()
            }

            // 1. STAGE 01: EXPERIENCE LEDGER PREVIEW (Spacious Architectural Ledger)
            item {
                EditorialChapterHeader(
                    number = "01",
                    stageLabel = "EXPERIENCE & REMOTE AUDIT",
                    title = "Public Sector Audit &",
                    italicAccent = "Pedagogy"
                )
                Spacer(modifier = Modifier.height(16.dp))
                Column(verticalArrangement = Arrangement.spacedBy(18.dp)) {
                    PortfolioDataSource.workExperiences.forEachIndexed { idx, exp ->
                        WebLedgerExperienceRow(
                            chapterNum = "0${idx + 1}",
                            experience = exp
                        )
                    }
                }
            }

            // 2. STAGE 02: 3D FLOATING PROJECT BROWSER FRAMES
            item {
                EditorialChapterHeader(
                    number = "02",
                    stageLabel = "SELECTED TECHNICAL EXHIBITIONS",
                    title = "Anomalies &",
                    italicAccent = "Systems"
                )
                Spacer(modifier = Modifier.height(18.dp))
                Column(verticalArrangement = Arrangement.spacedBy(26.dp)) {
                    PortfolioDataSource.projects.take(3).forEachIndexed { idx, project ->
                        WebFloatingProjectFrame(
                            index = idx,
                            project = project,
                            onInspect = {
                                if (project.id == "campushire") {
                                    onOpenCampusHireDetail()
                                } else {
                                    val url = project.liveUrl ?: project.githubUrl
                                    val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
                                    context.startActivity(intent)
                                }
                            }
                        )
                    }
                }
            }

            // 3. STAGE 03: 3D PAGE-FLIPPING BOOK ("Hello AI")
            item {
                EditorialChapterHeader(
                    number = "03",
                    stageLabel = "AUTHORED MONOGRAPH · 3D PAGE FLIP",
                    title = "Hello AI",
                    italicAccent = "Textbook"
                )
                Spacer(modifier = Modifier.height(18.dp))
                BookPageFlipShowcase(
                    onOpenAmazon = {
                        val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://www.amazon.in/dp/9999331718"))
                        context.startActivity(intent)
                    }
                )
            }

            // 4. PEER-REVIEWED RESEARCH & PUBLICATIONS
            item {
                EditorialChapterHeader(
                    number = "04",
                    stageLabel = "PEER-REVIEWED RESEARCH",
                    title = "Academic",
                    italicAccent = "Inquiries"
                )
            }

            itemsIndexed(PortfolioDataSource.milestones) { index, milestone ->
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

            // 5. FULL CHAPTER EXPLORER & WEB FOOTER ("Let's work together.")
            item {
                EditorialChapterHeader(
                    number = "05",
                    stageLabel = "DEEP-DIVE CHAPTERS",
                    title = "Explore Full",
                    italicAccent = "Dossiers"
                )
                Spacer(modifier = Modifier.height(16.dp))
                QuickNavigationRow(onNavigate = onNavigate)
                Spacer(modifier = Modifier.height(36.dp))
                WebEditorialFooter(
                    onContactClick = onContactClick,
                    onEmailDirect = {
                        val intent = Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:arorakasak2005@gmail.com"))
                        context.startActivity(Intent.createChooser(intent, "Send Email"))
                    }
                )
                Spacer(modifier = Modifier.height(84.dp))
            }
        }
    }
}

@Composable
fun EditorialHeroSection(
    stageLabel: String = "STAGE 00 // CHAOS TELEMETRY",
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
            .testTag("hero_card")
    ) {
        // Top Horizon Metadata Strip
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(7.dp)
                        .clip(CircleShape)
                        .background(AccentTeal)
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = stageLabel,
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange,
                    letterSpacing = 1.3.sp
                )
            }
            Text(
                text = "TOUCH BACKGROUND TO INTERACT",
                fontSize = 9.sp,
                fontFamily = FontFamily.Monospace,
                color = AccentTeal
            )
        }

        Spacer(modifier = Modifier.height(12.dp))
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        Spacer(modifier = Modifier.height(22.dp))

        // Author Pill with Warm Cream Backdrop
        Row(
            modifier = Modifier
                .clip(RoundedCornerShape(30.dp))
                .background(SurfaceDark.copy(alpha = 0.92f))
                .border(1.dp, HairlineDark, RoundedCornerShape(30.dp))
                .padding(horizontal = 12.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Image(
                painter = painterResource(id = R.drawable.kasak_profile),
                contentDescription = "Kasak Photo",
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .size(26.dp)
                    .clip(CircleShape)
            )
            Spacer(modifier = Modifier.width(10.dp))
            Text(
                text = "Young Professional · Office of the CAG of India",
                color = TextInk,
                fontSize = 11.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Medium
            )
        }

        Spacer(modifier = Modifier.height(22.dp))

        // Oversized Editorial Serif Headline
        Text(
            text = buildAnnotatedString {
                append("I turn messy data into ")
                withStyle(
                    SpanStyle(
                        color = AccentOrange,
                        fontStyle = FontStyle.Italic,
                        fontWeight = FontWeight.Normal
                    )
                ) {
                    append("audit-ready")
                }
                append(" insight.")
            },
            fontSize = 42.sp,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.Light,
            color = TextInk,
            lineHeight = 46.sp
        )

        Spacer(modifier = Modifier.height(20.dp))

        // High-Contrast Warm Cream Glassmorphic Bio Panel
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(26.dp))
                .background(SurfaceDark.copy(alpha = 0.90f))
                .border(1.dp, HairlineDark, RoundedCornerShape(26.dp))
                .padding(22.dp)
        ) {
            Text(
                text = "B.Tech graduate in Artificial Intelligence & Data Science, working in data analytics and remote audit at the Office of the Comptroller & Auditor General of India. I also teach, mentor and write about machine learning.",
                fontSize = 15.sp,
                fontFamily = FontFamily.Serif,
                color = TextInk,
                lineHeight = 23.sp
            )

            Spacer(modifier = Modifier.height(20.dp))

            // Primary CTAs
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Button(
                    onClick = onGetInTouch,
                    modifier = Modifier
                        .weight(1f)
                        .height(48.dp)
                        .testTag("btn_get_in_touch"),
                    shape = RoundedCornerShape(24.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = AccentOrange)
                ) {
                    Text(
                        text = "Get in touch",
                        fontSize = 12.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                }

                Button(
                    onClick = onSeeMyWork,
                    modifier = Modifier
                        .weight(1f)
                        .height(48.dp)
                        .testTag("btn_see_my_work"),
                    shape = RoundedCornerShape(24.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = SurfaceElevatedDark)
                ) {
                    Text(
                        text = "See my work",
                        fontSize = 12.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.SemiBold,
                        color = TextInk
                    )
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                OutlinedButton(
                    onClick = onDownloadResume,
                    modifier = Modifier
                        .height(40.dp)
                        .testTag("btn_download_resume"),
                    shape = RoundedCornerShape(20.dp)
                ) {
                    Icon(
                        imageVector = Icons.Default.Download,
                        contentDescription = null,
                        tint = AccentOrange,
                        modifier = Modifier.size(14.dp)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = "Resume PDF",
                        fontSize = 11.sp,
                        fontFamily = FontFamily.Monospace,
                        color = TextInk
                    )
                }

                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    SocialIconPill(label = "LinkedIn", color = AccentOrange, onClick = onOpenLinkedIn)
                    SocialIconPill(label = "GitHub", color = TextInk, onClick = onOpenGitHub)
                    SocialIconPill(label = "Email", color = AccentTeal, onClick = onOpenEmail)
                }
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun WebLedgerExperienceRow(
    chapterNum: String,
    experience: WorkExperience
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(24.dp))
            .background(SurfaceDark.copy(alpha = 0.88f))
            .border(1.dp, HairlineDark, RoundedCornerShape(24.dp))
            .padding(20.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    text = chapterNum,
                    fontSize = 26.sp,
                    fontFamily = FontFamily.Serif,
                    fontStyle = FontStyle.Italic,
                    color = AccentOrange
                )
                Spacer(modifier = Modifier.width(12.dp))
                Column {
                    Text(
                        text = experience.title,
                        fontSize = 19.sp,
                        fontFamily = FontFamily.Serif,
                        color = TextInk
                    )
                    Text(
                        text = experience.company,
                        fontSize = 12.sp,
                        fontFamily = FontFamily.Monospace,
                        color = AccentTeal
                    )
                }
            }
        }

        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = "${experience.period} · ${experience.location}",
            fontSize = 11.sp,
            fontFamily = FontFamily.Monospace,
            color = TextMuted
        )

        Spacer(modifier = Modifier.height(10.dp))
        experience.achievements.take(2).forEach { point ->
            Row(
                modifier = Modifier.padding(vertical = 3.dp),
                verticalAlignment = Alignment.Top
            ) {
                Text(
                    text = "→ ",
                    fontSize = 12.sp,
                    fontFamily = FontFamily.Monospace,
                    color = AccentOrange
                )
                Text(
                    text = point,
                    fontSize = 13.sp,
                    color = TextInk.copy(alpha = 0.9f),
                    lineHeight = 19.sp
                )
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun WebFloatingProjectFrame(
    index: Int,
    project: ProjectItem,
    onInspect: () -> Unit
) {
    val tiltAngle = if (index % 2 == 0) 2.2f else -2.2f
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .graphicsLayer {
                cameraDistance = 18f * density
                rotationY = tiltAngle
            }
            .clip(RoundedCornerShape(24.dp))
            .background(SurfaceDark.copy(alpha = 0.94f))
            .border(1.dp, HairlineDark, RoundedCornerShape(24.dp))
            .clickable(onClick = onInspect)
    ) {
        // Browser Window Chrome Bar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(SurfaceElevatedDark)
                .padding(horizontal = 14.dp, vertical = 9.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                Box(modifier = Modifier.size(8.dp).clip(CircleShape).background(AccentOrange))
                Box(modifier = Modifier.size(8.dp).clip(CircleShape).background(Color(0xFFD97706)))
                Box(modifier = Modifier.size(8.dp).clip(CircleShape).background(AccentTeal))
            }
            Text(
                text = "https://kasak.dev/${project.id}",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                color = TextMuted
            )
            Icon(
                imageVector = Icons.Default.OpenInNew,
                contentDescription = "Open project",
                tint = AccentOrange,
                modifier = Modifier.size(13.dp)
            )
        }

        Column(modifier = Modifier.padding(18.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "0${index + 1} // ${project.category.uppercase()}",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = AccentOrange,
                    letterSpacing = 1.2.sp
                )
                Text(
                    text = project.tags.firstOrNull() ?: "PRODUCTION",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = AccentTeal
                )
            }
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = project.title,
                fontSize = 23.sp,
                fontFamily = FontFamily.Serif,
                color = TextInk
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = project.description,
                fontSize = 13.sp,
                color = TextMuted,
                lineHeight = 19.sp
            )
            Spacer(modifier = Modifier.height(12.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                project.techStack.forEach { tech ->
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(16.dp))
                            .background(SurfaceElevatedDark)
                            .border(1.dp, HairlineDark, RoundedCornerShape(16.dp))
                            .padding(horizontal = 9.dp, vertical = 4.dp)
                    ) {
                        Text(
                            text = tech,
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            color = TextInk
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun WebEditorialFooter(
    onContactClick: () -> Unit,
    onEmailDirect: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(28.dp))
            .background(SurfaceDark.copy(alpha = 0.94f))
            .border(1.dp, HairlineDark, RoundedCornerShape(28.dp))
            .padding(24.dp)
    ) {
        Text(
            text = "06 / AUDIT-READY HORIZON",
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            color = AccentOrange,
            letterSpacing = 1.5.sp
        )
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = buildAnnotatedString {
                append("Let's work ")
                withStyle(
                    SpanStyle(
                        color = AccentOrange,
                        fontStyle = FontStyle.Italic
                    )
                ) {
                    append("together.")
                }
            },
            fontSize = 36.sp,
            fontFamily = FontFamily.Serif,
            color = TextInk
        )
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = "arorakasak2005@gmail.com",
            fontSize = 17.sp,
            fontFamily = FontFamily.Serif,
            color = AccentTeal,
            modifier = Modifier.clickable(onClick = onEmailDirect)
        )
        Spacer(modifier = Modifier.height(16.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Button(
                onClick = onContactClick,
                shape = RoundedCornerShape(24.dp),
                colors = ButtonDefaults.buttonColors(containerColor = AccentOrange)
            ) {
                Icon(
                    imageVector = Icons.Default.Mail,
                    contentDescription = null,
                    tint = Color.White,
                    modifier = Modifier.size(14.dp)
                )
                Spacer(modifier = Modifier.width(6.dp))
                Text(
                    text = "SEND INQUIRY",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = Color.White
                )
            }
        }
    }
}

@Composable
fun OpenBenchmarksRibbon() {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 8.dp)
    ) {
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        Spacer(modifier = Modifier.height(20.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "94.5%",
                    fontSize = 34.sp,
                    fontFamily = FontFamily.Serif,
                    fontWeight = FontWeight.Light,
                    color = AccentOrange
                )
                Text(
                    text = "B.TECH AI & DS (2026)",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "GATE '26",
                    fontSize = 34.sp,
                    fontFamily = FontFamily.Serif,
                    fontStyle = FontStyle.Italic,
                    color = TextInk
                )
                Text(
                    text = "QUALIFIED · AI & DS",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
            }
        }

        Spacer(modifier = Modifier.height(20.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "UGC NET",
                    fontSize = 34.sp,
                    fontFamily = FontFamily.Serif,
                    fontWeight = FontWeight.Light,
                    color = AccentTeal
                )
                Text(
                    text = "COMPUTER SCIENCE",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "3 + 1 Book",
                    fontSize = 34.sp,
                    fontFamily = FontFamily.Serif,
                    fontStyle = FontStyle.Italic,
                    color = AccentOrange
                )
                Text(
                    text = "PUBLISHED RESEARCH",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
            }
        }

        Spacer(modifier = Modifier.height(20.dp))
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
    }
}

@Composable
fun SocialIconPill(
    label: String,
    color: Color,
    onClick: () -> Unit
) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(20.dp))
            .background(SurfaceElevatedDark)
            .border(1.dp, HairlineDark, RoundedCornerShape(20.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 10.dp, vertical = 6.dp)
    ) {
        Text(
            text = label,
            color = color,
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.SemiBold
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun MilestoneCard(
    indexNumber: String,
    milestone: MilestoneItem,
    onClick: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(24.dp))
            .background(SurfaceDark.copy(alpha = 0.9f))
            .border(1.dp, HairlineDark, RoundedCornerShape(24.dp))
            .clickable(onClick = onClick)
            .padding(20.dp)
            .testTag("milestone_card_${milestone.id}")
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "PUBLICATION // $indexNumber",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                color = AccentOrange,
                letterSpacing = 1.5.sp
            )
            if (milestone.linkUrl != null) {
                Icon(
                    imageVector = Icons.Default.OpenInNew,
                    contentDescription = "Open publication",
                    tint = AccentOrange,
                    modifier = Modifier.size(15.dp)
                )
            }
        }

        Spacer(modifier = Modifier.height(10.dp))

        Text(
            text = milestone.highlight,
            fontSize = 20.sp,
            fontFamily = FontFamily.Serif,
            color = TextInk,
            lineHeight = 26.sp
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = milestone.caption,
            fontSize = 13.sp,
            color = TextMuted,
            lineHeight = 19.sp
        )

        Spacer(modifier = Modifier.height(14.dp))

        FlowRow(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            milestone.tags.forEach { tag ->
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(20.dp))
                        .background(SurfaceElevatedDark)
                        .border(1.dp, HairlineDark, RoundedCornerShape(20.dp))
                        .padding(horizontal = 10.dp, vertical = 4.dp)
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
}

@Composable
fun QuickNavigationRow(onNavigate: (PortfolioScreen) -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        EditorialChapterLinkRow(
            number = "01",
            title = "Experience, Education & Certificates",
            subtitle = "CAG Remote Audit · 94.5% B.Tech · Community Filmstrip",
            onClick = { onNavigate(PortfolioScreen.EXPERIENCE) },
            tag = "quick_nav_experience"
        )
        EditorialChapterLinkRow(
            number = "02",
            title = "3D Floating Project Exhibitions",
            subtitle = "MapMyWork · CampusHire · CAG Pipelines",
            onClick = { onNavigate(PortfolioScreen.PROJECTS) },
            tag = "quick_nav_projects"
        )
        EditorialChapterLinkRow(
            number = "03",
            title = "Interactive Orbital Skill Constellation",
            subtitle = "Python, SQL, KNIME, ML, AWS S3 Radar",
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
            .clip(RoundedCornerShape(22.dp))
            .background(SurfaceDark.copy(alpha = 0.9f))
            .border(1.dp, HairlineDark, RoundedCornerShape(22.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 20.dp, vertical = 18.dp)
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
                fontSize = 28.sp,
                fontFamily = FontFamily.Serif,
                fontStyle = FontStyle.Italic,
                color = AccentOrange
            )
            Spacer(modifier = Modifier.width(16.dp))
            Column {
                Text(
                    text = title,
                    fontSize = 17.sp,
                    fontFamily = FontFamily.Serif,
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
        Icon(
            imageVector = Icons.AutoMirrored.Filled.ArrowForward,
            contentDescription = null,
            tint = AccentOrange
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
        Text(
            text = "$number / $stageLabel",
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            color = AccentOrange,
            letterSpacing = 1.6.sp
        )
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
                    append("$italicAccent.")
                }
            },
            fontSize = 32.sp,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.Light,
            color = TextInk
        )
    }
}

@Composable
fun SectionHeader(title: String, subtitle: String) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Text(
            text = title,
            fontSize = 24.sp,
            fontFamily = FontFamily.Serif,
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
