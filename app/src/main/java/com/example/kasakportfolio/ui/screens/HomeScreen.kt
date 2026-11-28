package com.example.kasakportfolio.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.OpenInNew
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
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
            .padding(horizontal = 20.dp),
        verticalArrangement = Arrangement.spacedBy(0.dp)
    ) {
        // =========================================================================
        // HERO: Asymmetric "Kasak." with red period + Positioning Line + 3 Stat Boxes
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
            HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        }

        // =========================================================================
        // 01 — EXPERIENCE: Vertical Timeline with Thin Rule & Tomato Red Dot Markers
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                JournalSectionLabel(number = "01", title = "EXPERIENCE")
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Audit & Teaching Chronicle.",
                    fontSize = 30.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextInk
                )
                Spacer(modifier = Modifier.height(20.dp))

                val timelineEntries = listOf(
                    Triple(
                        "Young Professional",
                        "Office of the Comptroller & Auditor General of India (CAG) · Sep 2026 – Present",
                        "Data analytics, remote audit, anomaly detection, SQL, Python."
                    ),
                    Triple(
                        "Software Faculty",
                        "Delhi Institute of Computer Science · Jul – Sep 2026",
                        "Python, ML, DSA, DBMS."
                    ),
                    Triple(
                        "Data Analytics Intern",
                        "Office of the Comptroller & Auditor General of India (CAG) · Jan – Jul 2026",
                        "KNIME audit workflows, REST APIs for NREGA and GeM, AWS S3 integration."
                    )
                )

                timelineEntries.forEachIndexed { idx, (role, orgAndDates, summary) ->
                    EditorialTimelineItem(
                        role = role,
                        orgAndDates = orgAndDates,
                        summary = summary,
                        isLast = idx == timelineEntries.lastIndex
                    )
                }
            }
            HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        }

        // =========================================================================
        // 02 — PROJECTS: Editorial List (First Project Featured Larger + Hover/Tap Arrow)
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                JournalSectionLabel(number = "02", title = "PROJECTS")
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Selected Technical Works.",
                    fontSize = 30.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextInk
                )
                Spacer(modifier = Modifier.height(20.dp))

                // Featured First Project (Larger)
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable {
                            val intent = Intent(
                                Intent.ACTION_VIEW,
                                Uri.parse("https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-")
                            )
                            context.startActivity(intent)
                        }
                        .padding(bottom = 22.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .background(AccentMustard)
                            .padding(horizontal = 8.dp, vertical = 3.dp)
                    ) {
                        Text(
                            text = "FEATURED / 01",
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            color = TextInk
                        )
                    }
                    Spacer(modifier = Modifier.height(10.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "MapMyWork",
                            fontSize = 34.sp,
                            fontFamily = FontFamily.Serif,
                            color = TextInk
                        )
                        Icon(
                            imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                            contentDescription = "Open MapMyWork",
                            tint = AccentOrange
                        )
                    }
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = "Geospatial workforce mapping application visualizing regional labor distribution and spatial telemetry.",
                        fontSize = 15.sp,
                        color = TextMuted,
                        lineHeight = 22.sp
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = "PYTHON · GEOPANDAS · GEOSPATIAL MAPPING",
                        fontSize = 11.sp,
                        fontFamily = FontFamily.Monospace,
                        color = TextLabelMuted,
                        letterSpacing = 1.sp
                    )
                }

                HorizontalDivider(color = HairlineDark, thickness = 1.dp)

                // Project 02: CampusHire Analytics
                EditorialProjectListRow(
                    number = "02",
                    title = "CampusHire Analytics",
                    description = "SQL placement system with automated candidate verification and recruitment audit trails.",
                    tags = "SQL · AUTOMATED CANDIDATE VERIFICATION",
                    onClick = onOpenCampusHireDetail
                )

                HorizontalDivider(color = HairlineDark, thickness = 1.dp)

                // Project 03: Audit Analytics & Data Integration
                EditorialProjectListRow(
                    number = "03",
                    title = "Audit Analytics & Data Integration",
                    description = "Automated validation workflows and government database integrations for NREGA and GeM pipelines.",
                    tags = "KNIME · REST APIS · AWS S3 · DATA VALIDATION",
                    onClick = { onNavigate(PortfolioScreen.PROJECTS) }
                )
            }
            HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        }

        // =========================================================================
        // 03 — WRITING / PUBLICATIONS: Mustard Book Block + Clean Journal Table
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                JournalSectionLabel(number = "03", title = "WRITING & PUBLICATIONS")
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Authored Book & Papers.",
                    fontSize = 30.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextInk
                )
                Spacer(modifier = Modifier.height(20.dp))

                // Mustard-Colored Featured Book Block ("Hello AI") with Typeset Mock Cover
                MustardBookFeatureBlock(
                    onOpenAmazon = {
                        val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://www.amazon.in/dp/9999331718"))
                        context.startActivity(intent)
                    }
                )

                Spacer(modifier = Modifier.height(24.dp))
                Text(
                    text = "JOURNAL & CONFERENCE PROCEEDINGS",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextLabelMuted,
                    letterSpacing = 1.4.sp
                )
                Spacer(modifier = Modifier.height(10.dp))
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
                    HorizontalDivider(color = HairlineDark, thickness = 1.dp)
                }
            }
        }

        // =========================================================================
        // 04 — SKILLS: Pill-Free Grid Separated by Thin Rules
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                JournalSectionLabel(number = "04", title = "SKILLS")
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Technical Index.",
                    fontSize = 30.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextInk
                )
                Spacer(modifier = Modifier.height(18.dp))
                EditorialSkillsGrid()
            }
            HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        }

        // =========================================================================
        // 05 — EDUCATION: B.Tech AI & Data Science
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                JournalSectionLabel(number = "05", title = "EDUCATION")
                Spacer(modifier = Modifier.height(8.dp))
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "2022 – 2026 · GGSIPU",
                        fontSize = 11.sp,
                        fontFamily = FontFamily.Monospace,
                        color = AccentOrange,
                        fontWeight = FontWeight.SemiBold
                    )
                    Box(
                        modifier = Modifier
                            .background(AccentMustard)
                            .padding(horizontal = 8.dp, vertical = 2.dp)
                    ) {
                        Text(
                            text = "94.5% AGGREGATE",
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            color = TextInk
                        )
                    }
                }
                Spacer(modifier = Modifier.height(8.dp))
                Text(
                    text = "B.Tech, Artificial Intelligence & Data Science",
                    fontSize = 26.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextInk
                )
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = "Dr. Akhilesh Das Gupta Institute of Professional Studies · GATE 2026 & UGC NET Qualified",
                    fontSize = 13.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
            }
            HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        }

        // =========================================================================
        // 06 — CONTACT: "Let's talk data." + Big Email Link + Chapter Index
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 32.dp)) {
                JournalSectionLabel(number = "06", title = "CONTACT")
                Spacer(modifier = Modifier.height(10.dp))
                Text(
                    text = buildAnnotatedString {
                        append("Let's talk data")
                        withStyle(SpanStyle(color = AccentOrange)) {
                            append(".")
                        }
                    },
                    fontSize = 44.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextInk,
                    lineHeight = 46.sp
                )
                Spacer(modifier = Modifier.height(12.dp))
                Text(
                    text = "arorakasak2005@gmail.com",
                    fontSize = 20.sp,
                    fontFamily = FontFamily.Serif,
                    color = AccentOrange,
                    textDecoration = TextDecoration.Underline,
                    modifier = Modifier.clickable {
                        val intent = Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:arorakasak2005@gmail.com"))
                        context.startActivity(Intent.createChooser(intent, "Send Email"))
                    }
                )

                Spacer(modifier = Modifier.height(24.dp))
                QuickNavigationRow(onNavigate = onNavigate)
                Spacer(modifier = Modifier.height(76.dp))
            }
        }
    }
}

@Composable
private fun JournalSectionLabel(number: String, title: String) {
    Text(
        text = "$number — $title",
        fontSize = 11.sp,
        fontFamily = FontFamily.Monospace,
        fontWeight = FontWeight.SemiBold,
        color = AccentOrange,
        letterSpacing = 1.6.sp
    )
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
            .padding(vertical = 24.dp)
            .testTag("hero_card")
    ) {
        // Issue Metadata Header
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(8.dp)
                        .background(AccentMustard)
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = "RESEARCH & AUDIT DOSSIER",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted,
                    letterSpacing = 1.3.sp
                )
            }
            Text(
                text = "NEW DELHI · CAG",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                color = TextLabelMuted
            )
        }

        Spacer(modifier = Modifier.height(18.dp))

        // Huge Display Serif Name "Kasak." with Tomato Red Period
        Text(
            text = buildAnnotatedString {
                append("Kasak")
                withStyle(SpanStyle(color = AccentOrange)) {
                    append(".")
                }
            },
            fontSize = 68.sp,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.Normal,
            color = TextInk,
            lineHeight = 68.sp
        )

        Spacer(modifier = Modifier.height(10.dp))

        // Positioning Line
        Text(
            text = buildAnnotatedString {
                append("I turn messy data into ")
                withStyle(
                    SpanStyle(
                        fontStyle = FontStyle.Italic,
                        textDecoration = TextDecoration.Underline,
                        color = TextInk
                    )
                ) {
                    append("audit-ready")
                }
                append(" insight.")
            },
            fontSize = 28.sp,
            fontFamily = FontFamily.Serif,
            color = TextInk,
            lineHeight = 34.sp
        )

        Spacer(modifier = Modifier.height(14.dp))

        // Editorial Body Intro
        Text(
            text = "AI & Data Science graduate working in data analytics and remote audit at the Office of the Comptroller & Auditor General of India, also a published author and researcher.",
            fontSize = 16.sp,
            color = TextMuted,
            lineHeight = 25.sp
        )

        Spacer(modifier = Modifier.height(18.dp))

        // Editorial Action Links
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .background(TextInk)
                    .clickable(onClick = onGetInTouch)
                    .padding(horizontal = 16.dp, vertical = 10.dp)
                    .testTag("btn_get_in_touch")
            ) {
                Text(
                    text = "GET IN TOUCH",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = CanvasAlabaster,
                    letterSpacing = 1.2.sp
                )
            }

            Box(
                modifier = Modifier
                    .border(1.dp, TextInk)
                    .clickable(onClick = onSeeMyWork)
                    .padding(horizontal = 16.dp, vertical = 10.dp)
                    .testTag("btn_see_my_work")
            ) {
                Text(
                    text = "02 — PROJECTS",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.SemiBold,
                    color = TextInk,
                    letterSpacing = 1.2.sp
                )
            }

            Text(
                text = "RESUME PDF ↗",
                fontSize = 11.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.SemiBold,
                color = AccentOrange,
                modifier = Modifier
                    .clickable(onClick = onDownloadResume)
                    .padding(vertical = 6.dp)
                    .testTag("btn_download_resume")
            )
        }

        Spacer(modifier = Modifier.height(24.dp))

        // Right-Side / Grid of 3 Stat Boxes ("GATE 2026", "UGC NET", "4 Publications") with Thin 1px Borders, No Shadows
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .border(1.dp, HairlineDark)
        ) {
            EditorialStatBox(
                label = "EXAM · 01",
                value = "GATE 2026",
                caption = "AI & Data Science",
                markerColor = AccentMustard,
                modifier = Modifier.weight(1f)
            )
            Box(
                modifier = Modifier
                    .width(1.dp)
                    .height(96.dp)
                    .background(HairlineDark)
            )
            EditorialStatBox(
                label = "EXAM · 02",
                value = "UGC NET",
                caption = "Computer Science",
                markerColor = AccentOrange,
                modifier = Modifier.weight(1f)
            )
            Box(
                modifier = Modifier
                    .width(1.dp)
                    .height(96.dp)
                    .background(HairlineDark)
            )
            EditorialStatBox(
                label = "OUTPUT · 03",
                value = "4 Works",
                caption = "1 Book · 3 Papers",
                markerColor = AccentMustard,
                modifier = Modifier.weight(1f)
            )
        }
    }
}

@Composable
private fun EditorialStatBox(
    label: String,
    value: String,
    caption: String,
    markerColor: Color,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier.padding(12.dp),
        verticalArrangement = Arrangement.SpaceBetween
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = label,
                fontSize = 9.sp,
                fontFamily = FontFamily.Monospace,
                color = TextLabelMuted
            )
            Box(
                modifier = Modifier
                    .size(6.dp)
                    .background(markerColor)
            )
        }
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = value,
            fontSize = 20.sp,
            fontFamily = FontFamily.Serif,
            color = TextInk
        )
        Text(
            text = caption,
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            color = TextMuted
        )
    }
}

@Composable
private fun EditorialTimelineItem(
    role: String,
    orgAndDates: String,
    summary: String,
    isLast: Boolean
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .height(IntrinsicSize.Min)
    ) {
        // Left Timeline Rule + Tomato Red Dot Marker
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            modifier = Modifier.width(24.dp)
        ) {
            Spacer(modifier = Modifier.height(6.dp))
            Box(
                modifier = Modifier
                    .size(9.dp)
                    .clip(CircleShape)
                    .background(AccentOrange)
            )
            if (!isLast) {
                Box(
                    modifier = Modifier
                        .width(1.dp)
                        .fillMaxHeight()
                        .background(HairlineDark)
                )
            }
        }

        Spacer(modifier = Modifier.width(12.dp))

        Column(
            modifier = Modifier
                .weight(1f)
                .padding(bottom = if (isLast) 4.dp else 22.dp)
        ) {
            Text(
                text = orgAndDates.uppercase(),
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                color = TextLabelMuted,
                letterSpacing = 1.sp
            )
            Spacer(modifier = Modifier.height(3.dp))
            Text(
                text = role,
                fontSize = 22.sp,
                fontFamily = FontFamily.Serif,
                color = TextInk
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = summary,
                fontSize = 15.sp,
                color = TextMuted,
                lineHeight = 22.sp
            )
        }
    }
}

@Composable
private fun EditorialProjectListRow(
    number: String,
    title: String,
    description: String,
    tags: String,
    onClick: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(vertical = 18.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    text = number,
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = AccentOrange,
                    fontWeight = FontWeight.Bold
                )
                Spacer(modifier = Modifier.width(10.dp))
                Text(
                    text = title,
                    fontSize = 24.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextInk
                )
            }
            Icon(
                imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                contentDescription = null,
                tint = AccentOrange,
                modifier = Modifier.size(18.dp)
            )
        }
        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = description,
            fontSize = 15.sp,
            color = TextMuted,
            lineHeight = 22.sp
        )
        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = tags,
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            color = TextLabelMuted,
            letterSpacing = 1.sp
        )
    }
}

@Composable
private fun MustardBookFeatureBlock(onOpenAmazon: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(AccentMustard)
            .border(1.dp, TextInk)
            .clickable(onClick = onOpenAmazon)
            .padding(20.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .background(TextInk)
                    .padding(horizontal = 8.dp, vertical = 3.dp)
            ) {
                Text(
                    text = "FEATURED BOOK",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = CanvasAlabaster
                )
            }
            Text(
                text = "ELIVA PRESS · ISBN 9999331718",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                color = TextInk
            )
        }

        Spacer(modifier = Modifier.height(14.dp))

        // Mock Book Cover Card inside Mustard Block
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Left Typeset Mock Book Cover
            Column(
                modifier = Modifier
                    .width(115.dp)
                    .background(CanvasAlabaster)
                    .border(1.5.dp, TextInk)
                    .padding(10.dp),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = "ELIVA PRESS",
                    fontSize = 8.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextLabelMuted
                )
                Spacer(modifier = Modifier.height(10.dp))
                Text(
                    text = "Hello AI.",
                    fontSize = 20.sp,
                    fontFamily = FontFamily.Serif,
                    fontStyle = FontStyle.Italic,
                    color = TextInk
                )
                Text(
                    text = "Machine Learning Primer",
                    fontSize = 9.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextMuted
                )
                Spacer(modifier = Modifier.height(14.dp))
                Text(
                    text = "KASAK · 9999331718",
                    fontSize = 8.sp,
                    fontFamily = FontFamily.Monospace,
                    color = AccentOrange
                )
            }

            // Right Book Metadata
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Hello AI: A Friendly Introduction to Machine Learning",
                    fontSize = 21.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextInk,
                    lineHeight = 25.sp
                )
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Author: Kasak · Publisher: Eliva Press · ISBN: 9999331718",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextInk
                )
                Spacer(modifier = Modifier.height(10.dp))
                Text(
                    text = "VIEW ON AMAZON ↗",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = TextInk,
                    textDecoration = TextDecoration.Underline
                )
            }
        }
    }
}

@Composable
private fun EditorialSkillsGrid() {
    val groups = listOf(
        "Languages" to "Python · SQL · R · Java",
        "Analytics & BI" to "KNIME · Power BI · Data Validation · ETL",
        "ML & AI" to "Machine Learning · OpenCV · GeoPandas",
        "Data & Cloud" to "AWS S3 · MySQL · REST APIs"
    )

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .border(1.dp, HairlineDark)
    ) {
        groups.forEachIndexed { idx, (category, items) ->
            Column(modifier = Modifier.padding(14.dp)) {
                Text(
                    text = "0${idx + 1} // ${category.uppercase()}",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextLabelMuted,
                    letterSpacing = 1.2.sp
                )
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = items,
                    fontSize = 15.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Medium,
                    color = TextInk
                )
            }
            if (idx < groups.lastIndex) {
                HorizontalDivider(color = HairlineDark, thickness = 1.dp)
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
            .padding(vertical = 14.dp)
            .testTag("milestone_card_${milestone.id}"),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.Top
    ) {
        Text(
            text = indexNumber,
            fontSize = 11.sp,
            fontFamily = FontFamily.Monospace,
            color = TextLabelMuted,
            modifier = Modifier.width(32.dp)
        )

        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = milestone.highlight,
                fontSize = 18.sp,
                fontFamily = FontFamily.Serif,
                color = TextInk,
                lineHeight = 23.sp
            )
            Spacer(modifier = Modifier.height(3.dp))
            Text(
                text = milestone.caption,
                fontSize = 12.sp,
                color = TextMuted,
                lineHeight = 17.sp
            )
            Spacer(modifier = Modifier.height(6.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                milestone.tags.forEach { tag ->
                    Text(
                        text = tag.uppercase(),
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        color = AccentOrange
                    )
                }
            }
        }

        if (milestone.linkUrl != null) {
            Icon(
                imageVector = Icons.Default.OpenInNew,
                contentDescription = "Open publication",
                tint = AccentOrange,
                modifier = Modifier.size(14.dp)
            )
        }
    }
}

@Composable
fun QuickNavigationRow(onNavigate: (PortfolioScreen) -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .border(1.dp, HairlineDark)
    ) {
        EditorialChapterLinkRow(
            number = "01",
            title = "Experience & Timeline Dossier",
            subtitle = "CAG · DICS · Internships",
            onClick = { onNavigate(PortfolioScreen.EXPERIENCE) },
            tag = "quick_nav_experience"
        )
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        EditorialChapterLinkRow(
            number = "02",
            title = "Projects Archive",
            subtitle = "MapMyWork · CampusHire · Audit Analytics",
            onClick = { onNavigate(PortfolioScreen.PROJECTS) },
            tag = "quick_nav_projects"
        )
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        EditorialChapterLinkRow(
            number = "04",
            title = "Complete Skills Index",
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
            .padding(horizontal = 16.dp, vertical = 14.dp)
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
                fontSize = 12.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange
            )
            Spacer(modifier = Modifier.width(14.dp))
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
        Text(
            text = "$number — $stageLabel",
            fontSize = 11.sp,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.SemiBold,
            color = AccentOrange,
            letterSpacing = 1.6.sp
        )
        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = buildAnnotatedString {
                append("$title ")
                withStyle(
                    SpanStyle(
                        color = TextInk,
                        fontStyle = FontStyle.Italic
                    )
                ) {
                    append(italicAccent)
                }
                withStyle(SpanStyle(color = AccentOrange)) {
                    append(".")
                }
            },
            fontSize = 32.sp,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.Normal,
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
