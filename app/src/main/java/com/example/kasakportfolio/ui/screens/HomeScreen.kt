package com.example.kasakportfolio.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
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
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.R
import com.example.kasakportfolio.ui.components.PortfolioScreen
import com.example.kasakportfolio.ui.theme.CaveatFontFamily
import com.example.kasakportfolio.ui.theme.CrimsonAccent
import com.example.kasakportfolio.ui.theme.ForestArch
import com.example.kasakportfolio.ui.theme.ForestGreen
import com.example.kasakportfolio.ui.theme.GreetingCream
import com.example.kasakportfolio.ui.theme.HairlineLight
import com.example.kasakportfolio.ui.theme.InkMuted
import com.example.kasakportfolio.ui.theme.InkPrimary
import com.example.kasakportfolio.ui.theme.InkSecondary
import com.example.kasakportfolio.ui.theme.InterTightFontFamily
import com.example.kasakportfolio.ui.theme.OffWhiteCanvas
import com.example.kasakportfolio.ui.theme.SurfaceWhite

@Composable
fun HomeScreen(
    onNavigate: (PortfolioScreen) -> Unit,
    onContactClick: () -> Unit,
    onOpenCampusHireDetail: () -> Unit = {},
    touchPoint: Offset? = null,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    var bookTilted by remember { mutableStateOf(false) }
    var activeEmotionIndex by remember { mutableIntStateOf(5) } // nostalgia

    val emotionLabels = listOf(
        "calm", "serenity", "hope", "joy", "warmth", "nostalgia", "wonder", "clarity"
    )
    val emotionColors = listOf(
        Color(0xFF3E849C),
        Color(0xFF4B8E5C),
        Color(0xFFB4B944),
        Color(0xFFE8B84B),
        Color(0xFFE57A54),
        Color(0xFFD64C64),
        Color(0xFF8A56AC),
        Color(0xFF4B64B4)
    )

    fun openUrl(url: String) {
        val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
        runCatching { context.startActivity(intent) }
    }

    LazyColumn(
        modifier = modifier
            .fillMaxSize()
            .background(OffWhiteCanvas)
            .testTag("home_screen_content"),
        contentPadding = PaddingValues(bottom = 0.dp)
    ) {
        // =====================================================================
        // 1. HERO (Deep Green #14261F)
        // =====================================================================
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(ForestGreen)
                    .padding(horizontal = 20.dp)
                    .padding(top = 8.dp, bottom = 28.dp)
                    .testTag("hero_card"),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = "KASAK BATRA",
                    fontFamily = InterTightFontFamily,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 46.sp,
                    lineHeight = 44.sp,
                    letterSpacing = (-1.8).sp,
                    color = OffWhiteCanvas,
                    textAlign = TextAlign.Center,
                    maxLines = 1
                )

                Spacer(modifier = Modifier.height(10.dp))

                // Arched portrait frame
                Box(
                    modifier = Modifier
                        .width(230.dp)
                        .height(270.dp)
                        .clip(RoundedCornerShape(topStart = 120.dp, topEnd = 120.dp))
                        .background(ForestArch),
                    contentAlignment = Alignment.BottomCenter
                ) {
                    Image(
                        painter = painterResource(id = R.drawable.kasak_profile),
                        contentDescription = "Kasak Batra portrait",
                        contentScale = ContentScale.Crop,
                        modifier = Modifier.fillMaxSize()
                    )
                }

                Spacer(modifier = Modifier.height(16.dp))

                // Three stat cards
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    HeroStatCard(value = "94.5%", subtitle = "B.Tech in AI & Data Science")
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        HeroStatCard(
                            value = "Hello AI",
                            subtitle = "Author of a machine learning book",
                            modifier = Modifier.weight(1f)
                        )
                        HeroStatCard(
                            value = "GATE + NET",
                            subtitle = "Qualified both in 2026",
                            modifier = Modifier.weight(1f)
                        )
                    }
                }

                Spacer(modifier = Modifier.height(22.dp))

                // Handwritten greeting + subcopy + CTA
                Column(modifier = Modifier.fillMaxWidth()) {
                    Text(
                        text = "Hi! I analyse, build, write and teach.",
                        fontFamily = CaveatFontFamily,
                        fontWeight = FontWeight.SemiBold,
                        fontSize = 27.sp,
                        lineHeight = 31.sp,
                        color = GreetingCream
                    )

                    Spacer(modifier = Modifier.height(8.dp))

                    Text(
                        text = "Data analyst and AI graduate from New Delhi, turning messy data into things people can actually use.",
                        fontFamily = InterTightFontFamily,
                        fontSize = 14.sp,
                        lineHeight = 21.sp,
                        color = Color(0xFFDCE1DD)
                    )

                    Spacer(modifier = Modifier.height(16.dp))

                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(999.dp))
                            .background(OffWhiteCanvas)
                            .clickable { onNavigate(PortfolioScreen.PROJECTS) }
                            .padding(horizontal = 22.dp, vertical = 12.dp)
                            .testTag("btn_see_my_work")
                    ) {
                        Text(
                            text = "Explore my work",
                            fontFamily = InterTightFontFamily,
                            fontWeight = FontWeight.Bold,
                            fontSize = 14.sp,
                            color = InkPrimary
                        )
                    }
                }
            }
        }

        // =====================================================================
        // 2. ABOUT (Off-white #F0F1EF)
        // =====================================================================
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(OffWhiteCanvas)
                    .padding(horizontal = 20.dp, vertical = 32.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp)
            ) {
                Text(
                    text = "I started with curiosity about how machines learn. Since then I have studied AI, published research, written a book, taught classrooms and built tools people can click.",
                    fontFamily = InterTightFontFamily,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 28.sp,
                    lineHeight = 32.sp,
                    letterSpacing = (-0.8).sp,
                    color = InkPrimary
                )

                Text(
                    text = "I’m Kasak Batra. I graduated in Artificial Intelligence & Data Science in 2026 and now work as a Young Professional in data analytics and visualisation at the C&AG of India. My days are Python, SQL, Power BI, Excel and KNIME: cleaning records, matching names that should match, and building dashboards that answer a question quickly.",
                    fontFamily = InterTightFontFamily,
                    fontSize = 14.5.sp,
                    lineHeight = 22.sp,
                    color = InkSecondary
                )

                Text(
                    text = buildAnnotatedString {
                        append("Outside that, I like explaining things. I wrote ")
                        withStyle(SpanStyle(fontStyle = FontStyle.Italic)) {
                            append("Hello AI")
                        }
                        append(" for people meeting machine learning for the first time, taught programming and data science at the Delhi Institute of Computer Science, and mentored hackathon teams. I also enjoy design, from web interfaces to campaign graphics for NSS.")
                    },
                    fontFamily = InterTightFontFamily,
                    fontSize = 14.5.sp,
                    lineHeight = 22.sp,
                    color = InkSecondary
                )

                Spacer(modifier = Modifier.height(6.dp))

                // Four "what I do" white cards
                val whatIDo = listOf(
                    "Data analytics" to "Cleaning, validation, ETL and dashboards in Excel, Power BI, SQL and KNIME.",
                    "Machine learning" to "Regression, classification, clustering, NLP, OpenCV and LLM/VLM evaluation.",
                    "Web building" to "Web design and development with React, JavaScript, HTML and CSS.",
                    "Teaching" to "Python, C++, Java, SQL, DSA, operating systems, databases and IoT."
                )
                whatIDo.chunked(2).forEach { pair ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        pair.forEach { (title, desc) ->
                            Column(
                                modifier = Modifier
                                    .weight(1f)
                                    .clip(RoundedCornerShape(18.dp))
                                    .background(SurfaceWhite)
                                    .padding(16.dp)
                            ) {
                                Text(
                                    text = title,
                                    fontFamily = InterTightFontFamily,
                                    fontWeight = FontWeight.ExtraBold,
                                    fontSize = 17.sp,
                                    lineHeight = 20.sp,
                                    color = InkPrimary
                                )
                                Spacer(modifier = Modifier.height(8.dp))
                                Text(
                                    text = desc,
                                    fontFamily = InterTightFontFamily,
                                    fontSize = 12.5.sp,
                                    lineHeight = 18.sp,
                                    color = InkSecondary
                                )
                            }
                        }
                    }
                }
            }
        }

        // =====================================================================
        // 3. SELECTED WORK (3 Large Case Panels)
        // =====================================================================
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(OffWhiteCanvas)
                    .padding(horizontal = 20.dp)
                    .padding(bottom = 36.dp),
                verticalArrangement = Arrangement.spacedBy(18.dp)
            ) {
                Text(
                    text = "Selected work",
                    fontFamily = InterTightFontFamily,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 38.sp,
                    lineHeight = 40.sp,
                    letterSpacing = (-1.2).sp,
                    color = InkPrimary,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth()
                )

                // Panel 1: MapMyWork (Deep Green)
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(24.dp))
                        .background(ForestGreen)
                        .padding(22.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        text = "01 · Geospatial",
                        fontFamily = InterTightFontFamily,
                        fontSize = 12.5.sp,
                        color = Color(0xFFB8C4BE)
                    )
                    Text(
                        text = "MapMyWork",
                        fontFamily = InterTightFontFamily,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 30.sp,
                        letterSpacing = (-0.8).sp,
                        color = Color.White
                    )
                    Text(
                        text = "An interactive map showing how a workforce is spread across cities. Filter it, click a marker, and see the numbers and details for that location.",
                        fontFamily = InterTightFontFamily,
                        fontSize = 14.sp,
                        lineHeight = 21.sp,
                        color = Color(0xFFDCE1DD)
                    )
                    Text(
                        text = buildAnnotatedString {
                            withStyle(SpanStyle(fontWeight = FontWeight.Bold, color = Color.White)) {
                                append("What I did: ")
                            }
                            append("built the mapping logic, user-driven filters and click-enabled markers.")
                        },
                        fontFamily = InterTightFontFamily,
                        fontSize = 13.5.sp,
                        lineHeight = 20.sp,
                        color = Color(0xFFDCE1DD)
                    )
                    Text(
                        text = "Python · GeoPandas",
                        fontFamily = InterTightFontFamily,
                        fontSize = 12.5.sp,
                        color = Color(0xFFB8C4BE)
                    )
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(999.dp))
                            .background(OffWhiteCanvas)
                            .clickable {
                                openUrl("https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-")
                            }
                            .padding(horizontal = 20.dp, vertical = 10.dp)
                    ) {
                        Text(
                            text = "View code",
                            fontFamily = InterTightFontFamily,
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.5.sp,
                            color = InkPrimary
                        )
                    }
                    // MapMyWork flat vector graphic
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .aspectRatio(1.45f)
                            .clip(RoundedCornerShape(16.dp))
                            .background(Color(0xFFF4F3EF))
                    ) {
                        Canvas(modifier = Modifier.fillMaxSize()) {
                            val gridColor = Color(0xFFE3E2DC)
                            for (i in 1..4) {
                                val y = size.height * i / 5f
                                drawLine(gridColor, Offset(0f, y), Offset(size.width, y), 1.dp.toPx())
                                val x = size.width * i / 5f
                                drawLine(gridColor, Offset(x, 0f), Offset(x, size.height), 1.dp.toPx())
                            }
                            val poly = Path().apply {
                                moveTo(size.width * 0.25f, size.height * 0.34f)
                                lineTo(size.width * 0.42f, size.height * 0.18f)
                                lineTo(size.width * 0.64f, size.height * 0.30f)
                                lineTo(size.width * 0.80f, size.height * 0.20f)
                                lineTo(size.width * 0.84f, size.height * 0.54f)
                                lineTo(size.width * 0.69f, size.height * 0.68f)
                                lineTo(size.width * 0.58f, size.height * 0.90f)
                                lineTo(size.width * 0.44f, size.height * 0.70f)
                                lineTo(size.width * 0.26f, size.height * 0.60f)
                                close()
                            }
                            drawPath(poly, color = Color(0xFFE2E1DC))
                            drawPath(poly, color = InkPrimary, style = Stroke(width = 1.4.dp.toPx()))

                            drawCircle(CrimsonAccent, radius = 10.dp.toPx(), center = Offset(size.width * 0.40f, size.height * 0.35f))
                            drawCircle(CrimsonAccent, radius = 4.5.dp.toPx(), center = Offset(size.width * 0.34f, size.height * 0.55f))
                            drawCircle(CrimsonAccent, radius = 17.dp.toPx(), center = Offset(size.width * 0.66f, size.height * 0.43f))
                            drawCircle(CrimsonAccent, radius = 7.dp.toPx(), center = Offset(size.width * 0.54f, size.height * 0.66f))
                        }
                    }
                }

                // Panel 2: EmotionsMemoria (Crimson #A8264A)
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(24.dp))
                        .background(CrimsonAccent)
                        .padding(22.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        text = "02 · AI web app, built solo",
                        fontFamily = InterTightFontFamily,
                        fontSize = 12.5.sp,
                        color = Color(0xFFF5CCD7)
                    )
                    Text(
                        text = "EmotionsMemoria",
                        fontFamily = InterTightFontFamily,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 30.sp,
                        letterSpacing = (-0.8).sp,
                        color = Color.White
                    )
                    Text(
                        text = "Upload a photograph and it becomes a memory capsule, tagged on an eight-point emotion wheel, with colours that follow the mood and a certificate you can download.",
                        fontFamily = InterTightFontFamily,
                        fontSize = 14.sp,
                        lineHeight = 21.sp,
                        color = Color(0xFFF9E4EA)
                    )
                    Text(
                        text = buildAnnotatedString {
                            withStyle(SpanStyle(fontWeight = FontWeight.Bold, color = Color.White)) {
                                append("What I did: ")
                            }
                            append("the idea, the interface and the live deployment.")
                        },
                        fontFamily = InterTightFontFamily,
                        fontSize = 13.5.sp,
                        lineHeight = 20.sp,
                        color = Color(0xFFF9E4EA)
                    )
                    Text(
                        text = "React · Netlify",
                        fontFamily = InterTightFontFamily,
                        fontSize = 12.5.sp,
                        color = Color(0xFFF5CCD7)
                    )
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(999.dp))
                            .background(Color.White)
                            .clickable { openUrl("https://emotionsmemoria.netlify.app/") }
                            .padding(horizontal = 20.dp, vertical = 10.dp)
                    ) {
                        Text(
                            text = "Open live app",
                            fontFamily = InterTightFontFamily,
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.5.sp,
                            color = InkPrimary
                        )
                    }
                    // Interactive 8-point emotion wheel
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .aspectRatio(1.45f)
                            .clip(RoundedCornerShape(16.dp))
                            .background(Color(0xFF1A181B))
                            .clickable { activeEmotionIndex = (activeEmotionIndex + 1) % emotionLabels.size },
                        contentAlignment = Alignment.Center
                    ) {
                        Canvas(modifier = Modifier.fillMaxSize().padding(28.dp)) {
                            val diameter = size.minDimension
                            val topLeft = Offset((size.width - diameter) / 2f, (size.height - diameter) / 2f)
                            val arcSize = Size(diameter, diameter)
                            val strokeWidth = 14.dp.toPx()
                            emotionColors.forEachIndexed { idx, color ->
                                drawArc(
                                    color = color,
                                    startAngle = -135f + idx * 45f,
                                    sweepAngle = 45f,
                                    useCenter = false,
                                    topLeft = topLeft,
                                    size = arcSize,
                                    style = Stroke(
                                        width = if (idx == activeEmotionIndex) strokeWidth + 3.dp.toPx() else strokeWidth,
                                        cap = StrokeCap.Butt
                                    )
                                )
                            }
                        }
                        Text(
                            text = emotionLabels[activeEmotionIndex],
                            fontFamily = InterTightFontFamily,
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 16.sp,
                            color = OffWhiteCanvas
                        )
                    }
                }

                // Panel 3: CampusHire Analytics (Pure White + Real Screenshot)
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(24.dp))
                        .background(SurfaceWhite)
                        .padding(22.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        text = "03 · Full stack",
                        fontFamily = InterTightFontFamily,
                        fontSize = 12.5.sp,
                        color = InkMuted
                    )
                    Text(
                        text = "CampusHire\nAnalytics",
                        fontFamily = InterTightFontFamily,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 30.sp,
                        lineHeight = 32.sp,
                        letterSpacing = (-0.8).sp,
                        color = InkPrimary
                    )
                    Text(
                        text = "A placement management system that checks candidates automatically, so eligibility is verified from the database instead of by hand.",
                        fontFamily = InterTightFontFamily,
                        fontSize = 14.sp,
                        lineHeight = 21.sp,
                        color = InkSecondary
                    )
                    Text(
                        text = buildAnnotatedString {
                            withStyle(SpanStyle(fontWeight = FontWeight.Bold, color = InkPrimary)) {
                                append("What I did: ")
                            }
                            append("the SQL back end and a responsive interface.")
                        },
                        fontFamily = InterTightFontFamily,
                        fontSize = 13.5.sp,
                        lineHeight = 20.sp,
                        color = InkSecondary
                    )
                    Text(
                        text = "HTML · CSS · JavaScript · SQL",
                        fontFamily = InterTightFontFamily,
                        fontSize = 12.5.sp,
                        color = InkMuted
                    )
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .background(ForestGreen)
                                .clickable { openUrl("https://github.com/KASAKBATRA/CampusHire_Analytics") }
                                .padding(horizontal = 18.dp, vertical = 10.dp)
                        ) {
                            Text(
                                text = "View code",
                                fontFamily = InterTightFontFamily,
                                fontWeight = FontWeight.Bold,
                                fontSize = 13.5.sp,
                                color = OffWhiteCanvas
                            )
                        }
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .background(OffWhiteCanvas)
                                .clickable { onOpenCampusHireDetail() }
                                .padding(horizontal = 18.dp, vertical = 10.dp)
                        ) {
                            Text(
                                text = "Case study",
                                fontFamily = InterTightFontFamily,
                                fontWeight = FontWeight.Bold,
                                fontSize = 13.5.sp,
                                color = InkPrimary
                            )
                        }
                    }
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(OffWhiteCanvas)
                            .padding(10.dp)
                    ) {
                        Image(
                            painter = painterResource(id = R.drawable.campushire_hero),
                            contentDescription = "CampusHire Analytics live interface screenshot",
                            contentScale = ContentScale.FillWidth,
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(10.dp))
                        )
                    }
                }
            }
        }

        // =====================================================================
        // 4. WRITING (Deep Green #14261F)
        // =====================================================================
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(ForestGreen)
                    .padding(horizontal = 20.dp, vertical = 36.dp),
                verticalArrangement = Arrangement.spacedBy(20.dp)
            ) {
                // Interactive 3D crimson hardcover Hello AI
                Box(
                    modifier = Modifier.fillMaxWidth(),
                    contentAlignment = Alignment.Center
                ) {
                    Box(
                        modifier = Modifier
                            .width(190.dp)
                            .height(255.dp)
                            .graphicsLayer {
                                rotationY = if (bookTilted) 14f else -10f
                                cameraDistance = 14f * density
                            }
                            .clickable { bookTilted = !bookTilted }
                    ) {
                        // Spine edge
                        Box(
                            modifier = Modifier
                                .align(Alignment.CenterStart)
                                .width(10.dp)
                                .height(255.dp)
                                .clip(RoundedCornerShape(topStart = 4.dp, bottomStart = 4.dp))
                                .background(Color(0xFF841C39))
                        )
                        // Page block edge
                        Box(
                            modifier = Modifier
                                .align(Alignment.CenterEnd)
                                .width(8.dp)
                                .height(246.dp)
                                .background(Color(0xFFEFECE5))
                        )
                        // Front crimson cover
                        Column(
                            modifier = Modifier
                                .fillMaxSize()
                                .padding(start = 7.dp, end = 6.dp)
                                .clip(RoundedCornerShape(topEnd = 3.dp, bottomEnd = 3.dp))
                                .background(CrimsonAccent)
                                .padding(20.dp),
                            verticalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(
                                text = "Hello\nAI",
                                fontFamily = InterTightFontFamily,
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 36.sp,
                                lineHeight = 36.sp,
                                letterSpacing = (-1.0).sp,
                                color = Color.White
                            )
                            Text(
                                text = "Kasak Batra",
                                fontFamily = InterTightFontFamily,
                                fontSize = 13.sp,
                                color = Color(0xFFF5D6DF)
                            )
                        }
                    }
                }

                Text(
                    text = "I wrote a\nbook.",
                    fontFamily = InterTightFontFamily,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 40.sp,
                    lineHeight = 40.sp,
                    letterSpacing = (-1.4).sp,
                    color = Color.White
                )

                Text(
                    text = "Hello AI: A Friendly Introduction to Machine Learning, published by Eliva Press. It is written for students and beginners who want the ideas in plain language before the maths gets heavy.",
                    fontFamily = InterTightFontFamily,
                    fontSize = 15.sp,
                    lineHeight = 23.sp,
                    color = Color(0xFFDCE1DD)
                )

                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(999.dp))
                        .background(OffWhiteCanvas)
                        .clickable { openUrl("https://www.amazon.in/dp/9999331718") }
                        .padding(horizontal = 22.dp, vertical = 12.dp)
                ) {
                    Text(
                        text = "Find it on Amazon",
                        fontFamily = InterTightFontFamily,
                        fontWeight = FontWeight.Bold,
                        fontSize = 14.sp,
                        color = InkPrimary
                    )
                }

                Spacer(modifier = Modifier.height(6.dp))

                // Three white research paper cards
                val papers = listOf(
                    Triple("IJEDR · Nov 2025", "Nutricaree: Bridging Nutrition Science and Digital Wellness", "Vol. 13, Issue 4" to "https://www.ijedr.org/"),
                    Triple("IJPREMS · Nov 2024", "Data Science Solutions for Next Generation Cities", "Vol. 04, Issue 11, pp. 928–930" to "https://www.ijprems.com/"),
                    Triple("NCBISF 2024 · Presented", "Image to Pencil Recognition using Machine Learning and OpenCV", "Conference paper" to "https://github.com/jyotirana2005/Image-to-Pencil-Recognition-Using-ML-OpenCV")
                )
                papers.forEach { (venue, title, detailAndUrl) ->
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(18.dp))
                            .background(SurfaceWhite)
                            .clickable { openUrl(detailAndUrl.second) }
                            .padding(20.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Text(
                            text = venue,
                            fontFamily = InterTightFontFamily,
                            fontSize = 12.5.sp,
                            color = InkMuted
                        )
                        Text(
                            text = title,
                            fontFamily = InterTightFontFamily,
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 18.sp,
                            lineHeight = 22.sp,
                            color = InkPrimary
                        )
                        Text(
                            text = detailAndUrl.first,
                            fontFamily = InterTightFontFamily,
                            fontSize = 13.5.sp,
                            color = InkSecondary
                        )
                    }
                }
            }
        }

        // =====================================================================
        // 5. MY JOURNEY (Off-white #F0F1EF)
        // =====================================================================
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(OffWhiteCanvas)
                    .padding(horizontal = 20.dp, vertical = 34.dp),
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                Text(
                    text = "My journey",
                    fontFamily = InterTightFontFamily,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 38.sp,
                    letterSpacing = (-1.2).sp,
                    color = InkPrimary
                )

                val journey = listOf(
                    listOf(
                        "Sep 2026 to now",
                        "Young Professional, Data Analytics & Visualisation",
                        "C&AG of India, RDAC (Railway Wing)",
                        "Designed an Excel dashboard prototype, developed data collection toolkits, standardised application names with Python and Excel, built a React office mapping portal and compiled datasets and training records."
                    ),
                    listOf(
                        "Jul to Sep 2026",
                        "Software Faculty",
                        "Delhi Institute of Computer Science",
                        "Trained students in Python, C, C++, Java, SQL and data analytics, and taught data science, machine learning, DSA, IoT, operating systems and databases through lectures and labs."
                    ),
                    listOf(
                        "Jan to Jul 2026",
                        "Data Analytics Intern",
                        "Office of the C&AG of India (CDMA)",
                        "Built KNIME workflows for validation, anomaly detection, duplicates and reconciliation, created REST APIs moving data into AWS S3, ran SQL analysis and evaluated LLMs and vision language models."
                    ),
                    listOf(
                        "2022 to 2026",
                        "B.Tech, Artificial Intelligence & Data Science",
                        "Dr. Akhilesh Das Gupta Institute of Professional Studies · 94.5%",
                        "Before this: CBSE Class XII 89% (2022) and Class X 84% (2020)."
                    )
                )

                journey.forEach { entry ->
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(18.dp))
                            .background(SurfaceWhite)
                            .padding(20.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text(
                            text = entry[0],
                            fontFamily = InterTightFontFamily,
                            fontSize = 12.5.sp,
                            color = InkMuted
                        )
                        Text(
                            text = entry[1],
                            fontFamily = InterTightFontFamily,
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 20.sp,
                            lineHeight = 24.sp,
                            color = InkPrimary
                        )
                        Text(
                            text = entry[2],
                            fontFamily = InterTightFontFamily,
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.5.sp,
                            color = InkPrimary
                        )
                        Text(
                            text = entry[3],
                            fontFamily = InterTightFontFamily,
                            fontSize = 13.5.sp,
                            lineHeight = 20.sp,
                            color = InkSecondary
                        )
                    }
                }
            }
        }

        // =====================================================================
        // 6. BEYOND THE DAY JOB + TOOLBOX
        // =====================================================================
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(OffWhiteCanvas)
                    .padding(horizontal = 20.dp)
                    .padding(bottom = 36.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text(
                    text = "Beyond the day job",
                    fontFamily = InterTightFontFamily,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 36.sp,
                    lineHeight = 38.sp,
                    letterSpacing = (-1.1).sp,
                    color = InkPrimary
                )

                val beyond = listOf(
                    "NPTEL, top 2%" to "Business Analytics & Data Mining with R, 2025",
                    "EPAM Scholar" to "2024–25",
                    "IBM Summer Training" to "Machine learning, deep learning, generative AI and IBM Cloud, 2024",
                    "Graphics Head, NSS" to "Visual design for the National Service Scheme",
                    "Hackathon mentor" to "Guided 15+ teams at Codeveda",
                    "Volunteer" to "Khelo India Para Games"
                )
                beyond.chunked(2).forEach { pair ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        pair.forEach { (title, desc) ->
                            Column(
                                modifier = Modifier
                                    .weight(1f)
                                    .clip(RoundedCornerShape(18.dp))
                                    .background(SurfaceWhite)
                                    .padding(16.dp)
                            ) {
                                Text(
                                    text = title,
                                    fontFamily = InterTightFontFamily,
                                    fontWeight = FontWeight.ExtraBold,
                                    fontSize = 16.5.sp,
                                    lineHeight = 20.sp,
                                    color = InkPrimary
                                )
                                Spacer(modifier = Modifier.height(6.dp))
                                Text(
                                    text = desc,
                                    fontFamily = InterTightFontFamily,
                                    fontSize = 12.5.sp,
                                    lineHeight = 18.sp,
                                    color = InkSecondary
                                )
                            }
                        }
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                Text(
                    text = "Toolbox",
                    fontFamily = InterTightFontFamily,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 22.sp,
                    color = InkPrimary
                )
                Text(
                    text = "Python, SQL, R, Java, C, JavaScript, React, HTML, CSS · Excel, Power BI, KNIME, ETL · NumPy, Pandas, GeoPandas, Scikit-learn, Matplotlib, OpenCV · AWS S3, MySQL, Neon · Git, GitHub, VS Code, Cursor, GitHub Copilot, Claude",
                    fontFamily = InterTightFontFamily,
                    fontSize = 14.sp,
                    lineHeight = 22.sp,
                    color = InkSecondary
                )
            }
        }

        // =====================================================================
        // 7. FOOTER ("Say hello." in Deep Green #14261F)
        // =====================================================================
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(ForestGreen)
                    .padding(horizontal = 24.dp, vertical = 48.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                Text(
                    text = "Say hello.",
                    fontFamily = InterTightFontFamily,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 44.sp,
                    letterSpacing = (-1.4).sp,
                    color = Color.White,
                    textAlign = TextAlign.Center
                )
                Text(
                    text = "Data, machine learning, teaching or a web project: tell me what you are working on.",
                    fontFamily = InterTightFontFamily,
                    fontSize = 14.5.sp,
                    lineHeight = 22.sp,
                    color = Color(0xFFDCE1DD),
                    textAlign = TextAlign.Center
                )
                Spacer(modifier = Modifier.height(4.dp))
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(999.dp))
                        .background(OffWhiteCanvas)
                        .clickable {
                            val intent = Intent(Intent.ACTION_SENDTO).apply {
                                data = Uri.parse("mailto:arorakasak2005@gmail.com")
                            }
                            runCatching { context.startActivity(intent) }
                        }
                        .padding(horizontal = 24.dp, vertical = 14.dp)
                        .testTag("btn_get_in_touch")
                ) {
                    Text(
                        text = "arorakasak2005@gmail.com",
                        fontFamily = InterTightFontFamily,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 15.sp,
                        color = InkPrimary
                    )
                }
                Spacer(modifier = Modifier.height(4.dp))
                Row(
                    horizontalArrangement = Arrangement.spacedBy(22.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "LinkedIn",
                        fontFamily = InterTightFontFamily,
                        fontSize = 13.5.sp,
                        color = Color(0xFFDCE1DD),
                        modifier = Modifier.clickable { openUrl("https://www.linkedin.com/in/kasak-batra/") }
                    )
                    Text(
                        text = "GitHub",
                        fontFamily = InterTightFontFamily,
                        fontSize = 13.5.sp,
                        color = Color(0xFFDCE1DD),
                        modifier = Modifier.clickable { openUrl("https://github.com/KASAKBATRA") }
                    )
                    Text(
                        text = "Download résumé",
                        fontFamily = InterTightFontFamily,
                        fontSize = 13.5.sp,
                        color = Color(0xFFDCE1DD),
                        modifier = Modifier
                            .clickable { openUrl("https://portfoliokasak.netlify.app/Kasak_Resume.pdf") }
                            .testTag("btn_download_resume")
                    )
                }
            }
        }
    }
}

@Composable
private fun HeroStatCard(
    value: String,
    subtitle: String,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(OffWhiteCanvas)
            .padding(horizontal = 16.dp, vertical = 14.dp)
    ) {
        Text(
            text = value,
            fontFamily = InterTightFontFamily,
            fontWeight = FontWeight.ExtraBold,
            fontSize = 22.sp,
            letterSpacing = (-0.5).sp,
            color = InkPrimary
        )
        Spacer(modifier = Modifier.height(4.dp))
        Text(
            text = subtitle,
            fontFamily = InterTightFontFamily,
            fontSize = 12.5.sp,
            lineHeight = 16.sp,
            color = InkSecondary
        )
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
                text = "$number · $displayCategory",
                fontFamily = InterTightFontFamily,
                fontWeight = FontWeight.Medium,
                fontSize = 12.sp,
                color = InkMuted
            )

            if (actionLabel != null && onActionClick != null) {
                Text(
                    text = actionLabel,
                    fontFamily = InterTightFontFamily,
                    fontWeight = FontWeight.Bold,
                    fontSize = 12.sp,
                    color = CrimsonAccent,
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
                fontWeight = FontWeight.ExtraBold
            ),
            color = InkPrimary
        )

        Spacer(modifier = Modifier.height(6.dp))
        HorizontalDivider(thickness = 1.dp, color = HairlineLight)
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
