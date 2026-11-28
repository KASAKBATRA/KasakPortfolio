package com.example.kasakportfolio.ui.screens

import android.content.Intent
import android.net.Uri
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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.OpenInNew
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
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
            .drawBehind {
                // Faint dotted working-paper grid over #F4F1EA paper
                val step = 20.dp.toPx()
                val dotColor = Color(0x28111827)
                var x = step / 2f
                while (x < size.width) {
                    var y = step / 2f
                    while (y < size.height) {
                        drawCircle(
                            color = dotColor,
                            radius = 1.dp.toPx(),
                            center = Offset(x, y)
                        )
                        y += step
                    }
                    x += step
                }
            }
            .testTag("home_screen_content")
            .padding(horizontal = 20.dp),
        verticalArrangement = Arrangement.spacedBy(0.dp)
    ) {
        // =========================================================================
        // HERO: "Kasak" + "I turn messy data into audit-ready insight." + Fig. 1 Bar Chart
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
            HorizontalDivider(color = TextInk, thickness = 1.dp)
        }

        // =========================================================================
        // AUD-01 EXPERIENCE: Ruled Table (Period | Role | Organization | Scope)
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                AuditSectionHeader(
                    refId = "AUD-01",
                    title = "Experience",
                    meta = "SCHEDULE I · 03 VERIFIED ENTRIES"
                )
                Spacer(modifier = Modifier.height(16.dp))

                val ledgerRows = listOf(
                    AuditExperienceRowData(
                        period = "Sep 2026 – Present",
                        role = "Young Professional",
                        org = "Office of the Comptroller & Auditor General of India (CAG)",
                        scope = "Data analytics, remote audit, anomaly detection, SQL, Python."
                    ),
                    AuditExperienceRowData(
                        period = "Jul – Sep 2026",
                        role = "Software Faculty",
                        org = "Delhi Institute of Computer Science",
                        scope = "Python, ML, DSA, DBMS."
                    ),
                    AuditExperienceRowData(
                        period = "Jan – Jul 2026",
                        role = "Data Analytics Intern",
                        org = "Office of the Comptroller & Auditor General of India (CAG)",
                        scope = "KNIME audit workflows, REST APIs for NREGA and GeM, AWS S3 integration."
                    )
                )

                // Ruled Ledger Table
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .border(1.dp, TextInk)
                        .background(CanvasAlabaster)
                ) {
                    // Table Header Row
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .background(SurfaceCream)
                            .padding(horizontal = 12.dp, vertical = 8.dp),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "PERIOD / ROLE",
                            fontSize = 9.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            color = AccentOrange,
                            modifier = Modifier.weight(0.42f)
                        )
                        Text(
                            text = "ORGANIZATION & SCOPE",
                            fontSize = 9.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            color = AccentOrange,
                            modifier = Modifier.weight(0.58f)
                        )
                    }
                    HorizontalDivider(color = TextInk, thickness = 1.dp)

                    ledgerRows.forEachIndexed { idx, row ->
                        AuditLedgerExperienceRow(row = row)
                        if (idx < ledgerRows.lastIndex) {
                            HorizontalDivider(color = HairlineDark, thickness = 1.dp)
                        }
                    }
                }
            }
            HorizontalDivider(color = TextInk, thickness = 1.dp)
        }

        // =========================================================================
        // AUD-02 PROJECTS: Numbered Index List (01, 02, 03) with Oxblood Left Line
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                AuditSectionHeader(
                    refId = "AUD-02",
                    title = "Projects",
                    meta = "SCHEDULE II · TECHNICAL SYSTEMS INDEX"
                )
                Spacer(modifier = Modifier.height(14.dp))
                HorizontalDivider(color = TextInk, thickness = 1.dp)

                AuditProjectIndexRow(
                    number = "01",
                    title = "MapMyWork",
                    stack = "Python, GeoPandas",
                    summary = "Geospatial workforce mapping application.",
                    onClick = {
                        val intent = Intent(
                            Intent.ACTION_VIEW,
                            Uri.parse("https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-")
                        )
                        context.startActivity(intent)
                    }
                )
                HorizontalDivider(color = HairlineDark, thickness = 1.dp)

                AuditProjectIndexRow(
                    number = "02",
                    title = "CampusHire Analytics",
                    stack = "SQL",
                    summary = "Placement system with automated candidate verification.",
                    onClick = onOpenCampusHireDetail
                )
                HorizontalDivider(color = HairlineDark, thickness = 1.dp)

                AuditProjectIndexRow(
                    number = "03",
                    title = "Audit Analytics & Data Integration",
                    stack = "KNIME, REST APIs, AWS S3",
                    summary = "Automated validation workflows and government database integrations.",
                    onClick = { onNavigate(PortfolioScreen.PROJECTS) }
                )
                HorizontalDivider(color = TextInk, thickness = 1.dp)
            }
            HorizontalDivider(color = TextInk, thickness = 1.dp)
        }

        // =========================================================================
        // AUD-03 PUBLICATIONS: VERIFIED Stamps (2deg) + Ink-Colored "Hello AI" Cover Block
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                AuditSectionHeader(
                    refId = "AUD-03",
                    title = "Publications",
                    meta = "SCHEDULE III · 01 BOOK · 03 PAPERS"
                )
                Spacer(modifier = Modifier.height(16.dp))

                // Featured Top Entry: "Hello AI" with simple cover block in Ink Color (#111827)
                InkBookFeatureBlock(
                    onOpenAmazon = {
                        val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://www.amazon.in/dp/9999331718"))
                        context.startActivity(intent)
                    }
                )

                Spacer(modifier = Modifier.height(18.dp))
                HorizontalDivider(color = TextInk, thickness = 1.dp)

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
                    HorizontalDivider(
                        color = if (index == PortfolioDataSource.milestones.lastIndex) TextInk else HairlineDark,
                        thickness = 1.dp
                    )
                }
            }
            HorizontalDivider(color = TextInk, thickness = 1.dp)
        }

        // =========================================================================
        // AUD-04 SKILLS: Table with Categories on Left & Tool Names on Right
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                AuditSectionHeader(
                    refId = "AUD-04",
                    title = "Skills",
                    meta = "SCHEDULE IV · TECHNICAL CAPABILITY MATRIX"
                )
                Spacer(modifier = Modifier.height(16.dp))
                AuditSkillsTable()
            }
            HorizontalDivider(color = TextInk, thickness = 1.dp)
        }

        // =========================================================================
        // AUD-05 EDUCATION: B.Tech AI & Data Science · Qualified GATE 2026 and UGC NET
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                AuditSectionHeader(
                    refId = "AUD-05",
                    title = "Education",
                    meta = "SCHEDULE V · ACADEMIC CREDENTIALS"
                )
                Spacer(modifier = Modifier.height(16.dp))

                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .border(1.dp, TextInk)
                        .background(CanvasAlabaster)
                        .padding(16.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "DEGREE RECORD · 2022 – 2026",
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            color = AccentOrange
                        )
                        VerifiedStamp(highlighted = false)
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = "B.Tech, Artificial Intelligence & Data Science",
                        fontSize = 22.sp,
                        fontFamily = FontFamily.SansSerif,
                        fontWeight = FontWeight.Bold,
                        color = TextInk
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "Qualified GATE 2026 and UGC NET.",
                        fontSize = 15.sp,
                        fontFamily = FontFamily.SansSerif,
                        color = TextMuted
                    )
                }
            }
            HorizontalDivider(color = TextInk, thickness = 1.dp)
        }

        // =========================================================================
        // AUD-06 CONTACT & REPORT SIGN-OFF FOOTER: "Prepared by Kasak, 2026"
        // =========================================================================
        item {
            Column(modifier = Modifier.padding(vertical = 28.dp)) {
                AuditSectionHeader(
                    refId = "AUD-06",
                    title = "Contact",
                    meta = "SCHEDULE VI · DIRECT DISPATCH"
                )
                Spacer(modifier = Modifier.height(14.dp))
                Text(
                    text = "Direct correspondence for audit analytics, data engineering, and research inquiries:",
                    fontSize = 15.sp,
                    color = TextMuted,
                    lineHeight = 22.sp
                )
                Spacer(modifier = Modifier.height(10.dp))
                Text(
                    text = "arorakasak2005@gmail.com",
                    fontSize = 20.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange,
                    textDecoration = TextDecoration.Underline,
                    modifier = Modifier.clickable {
                        val intent = Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:arorakasak2005@gmail.com"))
                        context.startActivity(Intent.createChooser(intent, "Send Email"))
                    }
                )

                Spacer(modifier = Modifier.height(24.dp))
                QuickNavigationRow(onNavigate = onNavigate)

                Spacer(modifier = Modifier.height(24.dp))
                HorizontalDivider(color = TextInk, thickness = 1.dp)
                Spacer(modifier = Modifier.height(14.dp))

                // Official Report Sign-Off Footer
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column {
                        Text(
                            text = "AUDIT SIGN-OFF",
                            fontSize = 9.sp,
                            fontFamily = FontFamily.Monospace,
                            color = TextLabelMuted,
                            letterSpacing = 1.2.sp
                        )
                        Text(
                            text = "Prepared by Kasak, 2026",
                            fontSize = 13.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            color = TextInk
                        )
                    }
                    Text(
                        text = "arorakasak2005@gmail.com",
                        fontSize = 11.sp,
                        fontFamily = FontFamily.Monospace,
                        color = AccentOrange
                    )
                }

                Spacer(modifier = Modifier.height(72.dp))
            }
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
                Text(
                    text = refId,
                    fontSize = 12.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange,
                    letterSpacing = 1.4.sp
                )
                Spacer(modifier = Modifier.width(10.dp))
                Text(
                    text = title,
                    fontSize = 28.sp,
                    fontFamily = FontFamily.SansSerif,
                    fontWeight = FontWeight.Bold,
                    color = TextInk
                )
            }
        }
        Text(
            text = meta,
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            color = TextLabelMuted,
            letterSpacing = 1.1.sp
        )
    }
}

@Composable
private fun VerifiedStamp(highlighted: Boolean = false) {
    Box(
        modifier = Modifier
            .rotate(2f)
            .background(if (highlighted) AccentMustard else CanvasAlabaster)
            .border(1.5.dp, AccentOrange)
            .padding(horizontal = 6.dp, vertical = 2.dp)
    ) {
        Text(
            text = "VERIFIED",
            fontSize = 9.sp,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.Bold,
            color = AccentOrange,
            letterSpacing = 1.3.sp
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
            .padding(vertical = 22.dp)
            .testTag("hero_card")
    ) {
        // Working Paper Metadata Stamp
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    text = "WORKING PAPER // WP-2026-CAG",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange,
                    letterSpacing = 1.1.sp
                )
            }
            VerifiedStamp(highlighted = true)
        }

        Spacer(modifier = Modifier.height(14.dp))

        // Condensed Grotesk Headline "Kasak"
        Text(
            text = "Kasak",
            fontSize = 64.sp,
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.Bold,
            color = TextInk,
            lineHeight = 64.sp,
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
                        fontWeight = FontWeight.Bold
                    )
                ) {
                    append("audit-ready")
                }
                append(" insight.")
            },
            fontSize = 24.sp,
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.SemiBold,
            color = TextInk,
            lineHeight = 30.sp
        )

        Spacer(modifier = Modifier.height(12.dp))

        // Body Copy (17px equivalent clean sans)
        Text(
            text = "AI & Data Science graduate working in data analytics and remote audit at the Office of the Comptroller & Auditor General of India. Also a published author and researcher.",
            fontSize = 16.sp,
            fontFamily = FontFamily.SansSerif,
            color = TextMuted,
            lineHeight = 25.sp
        )

        Spacer(modifier = Modifier.height(16.dp))

        // Count-up Summary Strip
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .border(1.dp, HairlineDark)
                .background(CanvasAlabaster)
        ) {
            LedgerMetricCell(
                code = "METRIC 01",
                value = "94.5%",
                label = "B.TECH AI & DS",
                modifier = Modifier.weight(1f)
            )
            Box(
                modifier = Modifier
                    .width(1.dp)
                    .height(68.dp)
                    .background(HairlineDark)
            )
            LedgerMetricCell(
                code = "METRIC 02",
                value = "02",
                label = "GATE 2026 · UGC NET",
                modifier = Modifier.weight(1f)
            )
            Box(
                modifier = Modifier
                    .width(1.dp)
                    .height(68.dp)
                    .background(HairlineDark)
            )
            LedgerMetricCell(
                code = "METRIC 03",
                value = "04",
                label = "1 BOOK · 3 PAPERS",
                modifier = Modifier.weight(1f)
            )
        }

        Spacer(modifier = Modifier.height(18.dp))

        // Mock Bar Chart: "Fig. 1 — Anomaly detection, sample" with Signal Yellow (#F2E205) Outlier Bar
        AnomalySampleFigureCard()

        Spacer(modifier = Modifier.height(18.dp))

        // Primary Action Buttons
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .background(TextInk)
                    .clickable(onClick = onGetInTouch)
                    .padding(horizontal = 14.dp, vertical = 10.dp)
                    .testTag("btn_get_in_touch")
            ) {
                Text(
                    text = "AUD-06 // CONTACT",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = CanvasAlabaster,
                    letterSpacing = 1.1.sp
                )
            }

            Box(
                modifier = Modifier
                    .border(1.dp, TextInk)
                    .clickable(onClick = onSeeMyWork)
                    .padding(horizontal = 14.dp, vertical = 10.dp)
                    .testTag("btn_see_my_work")
            ) {
                Text(
                    text = "AUD-02 // PROJECTS",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = TextInk,
                    letterSpacing = 1.1.sp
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
    Column(modifier = modifier.padding(10.dp)) {
        Text(
            text = code,
            fontSize = 9.sp,
            fontFamily = FontFamily.Monospace,
            color = TextLabelMuted
        )
        Text(
            text = value,
            fontSize = 20.sp,
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.Bold,
            color = TextInk
        )
        Text(
            text = label,
            fontSize = 9.sp,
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
        Triple("B05", 0.94f, true), // Signal Yellow (#F2E205) Outlier
        Triple("B06", 0.38f, false),
        Triple("B07", 0.31f, false)
    )

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .border(1.dp, TextInk)
            .background(CanvasAlabaster)
            .padding(14.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "FIG. 1 — ANOMALY DETECTION, SAMPLE",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = TextInk,
                letterSpacing = 1.sp
            )
            Text(
                text = "Z > 2.5σ",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange
            )
        }

        Spacer(modifier = Modifier.height(8.dp))
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        Spacer(modifier = Modifier.height(12.dp))

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(128.dp)
        ) {
            // Dashed Oxblood 2.5σ threshold rule
            Canvas(modifier = Modifier.fillMaxSize()) {
                val thresholdY = size.height * 0.28f
                drawLine(
                    color = AccentOrange,
                    start = Offset(0f, thresholdY),
                    end = Offset(size.width, thresholdY),
                    strokeWidth = 1.dp.toPx(),
                    pathEffect = PathEffect.dashPathEffect(floatArrayOf(10f, 8f), 0f)
                )
            }

            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(top = 12.dp),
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
                                    .background(AccentMustard)
                                    .border(1.dp, TextInk)
                                    .padding(horizontal = 3.dp, vertical = 1.dp)
                            ) {
                                Text(
                                    text = "+3.8σ",
                                    fontSize = 8.sp,
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.Bold,
                                    color = TextInk
                                )
                            }
                            Spacer(modifier = Modifier.height(3.dp))
                        }

                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .fillMaxHeight(ratio * 0.78f)
                                .background(if (isOutlier) AccentMustard else TextInk)
                                .then(
                                    if (isOutlier) Modifier.border(1.5.dp, TextInk) else Modifier
                                )
                        )

                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = id,
                            fontSize = 9.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = if (isOutlier) FontWeight.Bold else FontWeight.Normal,
                            color = if (isOutlier) AccentOrange else TextLabelMuted
                        )
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        Spacer(modifier = Modifier.height(6.dp))

        Text(
            text = "FIG. 1 — AUTOMATED VARIANCE SCREENING ACROSS PROCUREMENT BATCHES (B01–B07). BATCH B05 FLAGGED IN SIGNAL YELLOW FOR REMOTE AUDIT REVIEW.",
            fontSize = 9.sp,
            fontFamily = FontFamily.Monospace,
            color = TextMuted,
            lineHeight = 14.sp
        )
    }
}

private data class AuditExperienceRowData(
    val period: String,
    val role: String,
    val org: String,
    val scope: String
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
                fontSize = 17.sp,
                fontFamily = FontFamily.SansSerif,
                fontWeight = FontWeight.Bold,
                color = TextInk
            )
        }

        Column(modifier = Modifier.weight(0.58f)) {
            Text(
                text = row.org.uppercase(),
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                color = TextInk,
                lineHeight = 14.sp
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = row.scope,
                fontSize = 14.sp,
                fontFamily = FontFamily.SansSerif,
                color = TextMuted,
                lineHeight = 20.sp
            )
        }
    }
}

@Composable
private fun AuditProjectIndexRow(
    number: String,
    title: String,
    stack: String,
    summary: String,
    onClick: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(vertical = 16.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        // Oxblood left accent rule + numbered index
        Row(
            modifier = Modifier.weight(1f),
            verticalAlignment = Alignment.Top
        ) {
            Box(
                modifier = Modifier
                    .width(3.dp)
                    .height(46.dp)
                    .background(AccentOrange)
            )
            Spacer(modifier = Modifier.width(10.dp))
            Text(
                text = number,
                fontSize = 12.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange,
                modifier = Modifier.width(26.dp)
            )
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = title,
                    fontSize = 21.sp,
                    fontFamily = FontFamily.SansSerif,
                    fontWeight = FontWeight.Bold,
                    color = TextInk
                )
                Spacer(modifier = Modifier.height(2.dp))
                Text(
                    text = stack.uppercase(),
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.SemiBold,
                    color = AccentOrange,
                    letterSpacing = 1.sp
                )
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = summary,
                    fontSize = 14.sp,
                    fontFamily = FontFamily.SansSerif,
                    color = TextMuted,
                    lineHeight = 20.sp
                )
            }
        }

        Spacer(modifier = Modifier.width(8.dp))
        Icon(
            imageVector = Icons.AutoMirrored.Filled.ArrowForward,
            contentDescription = "Inspect $title",
            tint = AccentOrange,
            modifier = Modifier.size(18.dp)
        )
    }
}

@Composable
private fun InkBookFeatureBlock(onOpenAmazon: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .border(1.dp, TextInk)
            .background(CanvasAlabaster)
            .clickable(onClick = onOpenAmazon)
            .padding(16.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "PUB-01 · AUTHORED MONOGRAPH",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange,
                letterSpacing = 1.1.sp
            )
            VerifiedStamp(highlighted = true)
        }

        Spacer(modifier = Modifier.height(14.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Simple Cover Block in Ink Color (#111827) with Title and "Eliva Press, ISBN 9999331718"
            Column(
                modifier = Modifier
                    .width(126.dp)
                    .background(TextInk)
                    .border(1.dp, TextInk)
                    .padding(12.dp),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = "MONOGRAPH",
                    fontSize = 8.sp,
                    fontFamily = FontFamily.Monospace,
                    color = Color(0xFF9CA3AF),
                    letterSpacing = 1.2.sp
                )
                Spacer(modifier = Modifier.height(14.dp))
                Text(
                    text = "Hello AI",
                    fontSize = 22.sp,
                    fontFamily = FontFamily.SansSerif,
                    fontWeight = FontWeight.Bold,
                    color = CanvasAlabaster
                )
                Text(
                    text = "A Friendly Introduction to Machine Learning",
                    fontSize = 9.sp,
                    fontFamily = FontFamily.SansSerif,
                    color = Color(0xFFD1D5DB),
                    lineHeight = 12.sp
                )
                Spacer(modifier = Modifier.height(14.dp))
                HorizontalDivider(color = Color(0xFF374151), thickness = 1.dp)
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Eliva Press, ISBN 9999331718",
                    fontSize = 8.sp,
                    fontFamily = FontFamily.Monospace,
                    color = CanvasAlabaster,
                    lineHeight = 11.sp
                )
            }

            // Right Monograph Details
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Hello AI: A Friendly Introduction to Machine Learning",
                    fontSize = 19.sp,
                    fontFamily = FontFamily.SansSerif,
                    fontWeight = FontWeight.Bold,
                    color = TextInk,
                    lineHeight = 24.sp
                )
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Eliva Press, ISBN 9999331718",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
                Spacer(modifier = Modifier.height(10.dp))
                Text(
                    text = "INSPECT RECORD (AMAZON) ↗",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange,
                    textDecoration = TextDecoration.Underline
                )
            }
        }
    }
}

@Composable
private fun AuditSkillsTable() {
    val groups = listOf(
        "Languages" to "Python · SQL · R · Java",
        "Analytics & BI" to "KNIME · Power BI · Data Validation · ETL",
        "ML & AI" to "Machine Learning · OpenCV · GeoPandas",
        "Data & Cloud" to "AWS S3 · MySQL · REST APIs"
    )

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .border(1.dp, TextInk)
            .background(CanvasAlabaster)
    ) {
        groups.forEachIndexed { idx, (category, tools) ->
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(12.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = category.uppercase(),
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.Bold,
                    color = AccentOrange,
                    modifier = Modifier.weight(0.36f)
                )
                Text(
                    text = tools,
                    fontSize = 14.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextInk,
                    modifier = Modifier.weight(0.64f)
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
                fontSize = 17.sp,
                fontFamily = FontFamily.SansSerif,
                fontWeight = FontWeight.Bold,
                color = TextInk,
                lineHeight = 22.sp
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

        Spacer(modifier = Modifier.width(8.dp))

        Column(horizontalAlignment = Alignment.End) {
            VerifiedStamp(highlighted = false)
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
            .border(1.dp, TextInk)
            .background(CanvasAlabaster)
    ) {
        EditorialChapterLinkRow(
            number = "AUD-01",
            title = "Experience & Audit Schedule",
            subtitle = "CAG · DICS · Internships",
            onClick = { onNavigate(PortfolioScreen.EXPERIENCE) },
            tag = "quick_nav_experience"
        )
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        EditorialChapterLinkRow(
            number = "AUD-02",
            title = "Projects Index",
            subtitle = "MapMyWork · CampusHire · Audit Analytics",
            onClick = { onNavigate(PortfolioScreen.PROJECTS) },
            tag = "quick_nav_projects"
        )
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        EditorialChapterLinkRow(
            number = "AUD-04",
            title = "Skills Matrix",
            subtitle = "Languages · Analytics & BI · ML & AI ·Data & Cloud",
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
                fontSize = 11.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = AccentOrange
            )
            Spacer(modifier = Modifier.width(12.dp))
            Column {
                Text(
                    text = title,
                    fontSize = 16.sp,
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
        Text(
            text = "AUD-$number — $stageLabel",
            fontSize = 11.sp,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.Bold,
            color = AccentOrange,
            letterSpacing = 1.4.sp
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
                    append(italicAccent)
                }
            },
            fontSize = 30.sp,
            fontFamily = FontFamily.SansSerif,
            fontWeight = FontWeight.Bold,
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
            fontWeight = FontWeight.Bold,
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
