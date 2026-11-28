package com.example.kasakportfolio.ui.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowLeft
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.MenuBook
import androidx.compose.material.icons.filled.OpenInNew
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.R
import com.example.kasakportfolio.ui.theme.AccentOrange
import com.example.kasakportfolio.ui.theme.AccentTeal
import com.example.kasakportfolio.ui.theme.HairlineDark
import com.example.kasakportfolio.ui.theme.SurfaceDark
import com.example.kasakportfolio.ui.theme.SurfaceElevatedDark
import com.example.kasakportfolio.ui.theme.TextInk
import com.example.kasakportfolio.ui.theme.TextMuted

@Composable
fun BookPageFlipShowcase(
    onOpenAmazon: () -> Unit,
    modifier: Modifier = Modifier
) {
    var currentPage by remember { mutableIntStateOf(0) }
    val totalPages = 4

    val flipRotation by animateFloatAsState(
        targetValue = currentPage * -180f,
        animationSpec = tween(durationMillis = 550),
        label = "book_page_flip"
    )

    Column(
        modifier = modifier.fillMaxWidth(),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        // 3D Page-Flipping Book Stage (Warm Editorial Paper & Terracotta Cloth Binding)
        Box(
            modifier = Modifier
                .width(280.dp)
                .height(360.dp)
                .graphicsLayer {
                    cameraDistance = 16f * density
                    rotationX = 4f
                    rotationY = -5f
                }
                .clip(RoundedCornerShape(topEnd = 18.dp, bottomEnd = 18.dp, topStart = 6.dp, bottomStart = 6.dp))
                .background(SurfaceDark)
                .border(
                    width = 1.5.dp,
                    color = AccentOrange.copy(alpha = 0.45f),
                    shape = RoundedCornerShape(topEnd = 18.dp, bottomEnd = 18.dp, topStart = 6.dp, bottomStart = 6.dp)
                )
                .clickable {
                    currentPage = (currentPage + 1) % totalPages
                }
        ) {
            // Left Book Spine Cloth Binding Accent (Warm Terracotta & Espresso Leather)
            Box(
                modifier = Modifier
                    .width(14.dp)
                    .height(360.dp)
                    .background(
                        Brush.horizontalGradient(
                            listOf(Color(0xFF8C3211), Color(0xFFE0531F), Color(0xFFB33F15))
                        )
                    )
            )

            // Page Content with 3D Y-axis page turn transition
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(start = 14.dp)
                    .graphicsLayer {
                        val normalized = (flipRotation % 180f)
                        rotationY = normalized * 0.08f
                    }
            ) {
                when (currentPage) {
                    0 -> {
                        // Page 0: Front Cover with Author Photo & Editorial Warm Overlay
                        Box(modifier = Modifier.fillMaxSize()) {
                            Image(
                                painter = painterResource(id = R.drawable.photo_1),
                                contentDescription = "Hello AI Book Cover",
                                contentScale = ContentScale.Crop,
                                modifier = Modifier.fillMaxSize()
                            )
                            Box(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .background(
                                        Brush.verticalGradient(
                                            listOf(
                                                Color(0xB3132A24),
                                                Color(0x99132A24),
                                                Color(0xF0132A24)
                                            )
                                        )
                                    )
                                    .padding(20.dp),
                                contentAlignment = Alignment.BottomStart
                            ) {
                                Column {
                                    Text(
                                        text = "ELIVA PRESS · ISBN 9999331718",
                                        fontSize = 10.sp,
                                        fontFamily = FontFamily.Monospace,
                                        color = Color(0xFFFF8C61),
                                        letterSpacing = 1.2.sp
                                    )
                                    Spacer(modifier = Modifier.height(6.dp))
                                    Text(
                                        text = "Hello AI.",
                                        fontSize = 36.sp,
                                        fontFamily = FontFamily.Serif,
                                        fontStyle = FontStyle.Italic,
                                        fontWeight = FontWeight.Normal,
                                        color = Color(0xFFFBF8F3)
                                    )
                                    Text(
                                        text = "A Friendly Introduction to Machine Learning",
                                        fontSize = 13.sp,
                                        color = Color(0xFFEBE4D8),
                                        lineHeight = 18.sp
                                    )
                                    Spacer(modifier = Modifier.height(14.dp))
                                    Row(
                                        modifier = Modifier.fillMaxWidth(),
                                        horizontalArrangement = Arrangement.SpaceBetween,
                                        verticalAlignment = Alignment.CenterVertically
                                    ) {
                                        Text(
                                            text = "BY KASAK BATRA",
                                            fontSize = 10.sp,
                                            fontFamily = FontFamily.Monospace,
                                            color = Color(0xFFD8CFC0)
                                        )
                                        Text(
                                            text = "Tap to flip page →",
                                            fontSize = 10.sp,
                                            fontFamily = FontFamily.Monospace,
                                            color = Color(0xFFFF8C61)
                                        )
                                    }
                                }
                            }
                        }
                    }

                    1 -> {
                        // Page 1: Author's Preface on Warm Cream Archival Paper
                        Column(
                            modifier = Modifier
                                .fillMaxSize()
                                .background(Color(0xFFFBF8F3))
                                .padding(22.dp),
                            verticalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column {
                                Text(
                                    text = "PAGE 01 // AUTHOR'S PREFACE",
                                    fontSize = 10.sp,
                                    fontFamily = FontFamily.Monospace,
                                    color = AccentOrange
                                )
                                Spacer(modifier = Modifier.height(12.dp))
                                Text(
                                    text = "To Every Curious Practitioner",
                                    fontSize = 22.sp,
                                    fontFamily = FontFamily.Serif,
                                    color = TextInk
                                )
                                Spacer(modifier = Modifier.height(12.dp))
                                Text(
                                    text = "“This volume was distilled from late-night experiments and classroom blackboards, bridging algorithmic rigor with everyday intuition. May it serve as your dependable map through intelligent computation.”",
                                    fontSize = 13.sp,
                                    fontStyle = FontStyle.Italic,
                                    color = TextInk.copy(alpha = 0.88f),
                                    lineHeight = 20.sp
                                )
                                Spacer(modifier = Modifier.height(14.dp))
                                Text(
                                    text = "— Kasak Batra",
                                    fontSize = 14.sp,
                                    fontFamily = FontFamily.Serif,
                                    color = AccentOrange
                                )
                            }

                            Text(
                                text = "Tap page to view Syllabus →",
                                fontSize = 10.sp,
                                fontFamily = FontFamily.Monospace,
                                color = TextMuted
                            )
                        }
                    }

                    2 -> {
                        // Page 2: Curriculum & Table of Contents on Warm Cream Paper
                        Column(
                            modifier = Modifier
                                .fillMaxSize()
                                .background(Color(0xFFFBF8F3))
                                .padding(22.dp),
                            verticalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column {
                                Text(
                                    text = "PAGE 09 // CONTENTS & SYLLABUS",
                                    fontSize = 10.sp,
                                    fontFamily = FontFamily.Monospace,
                                    color = AccentOrange
                                )
                                Spacer(modifier = Modifier.height(10.dp))
                                Text(
                                    text = "Core Chapters",
                                    fontSize = 22.sp,
                                    fontFamily = FontFamily.Serif,
                                    color = TextInk
                                )
                                Spacer(modifier = Modifier.height(14.dp))
                                val chapters = listOf(
                                    "01 / Geometry of Features" to "p. 18",
                                    "02 / Regression & Loss Landscapes" to "p. 45",
                                    "03 / Unsupervised Clustering" to "p. 82",
                                    "04 / Convolutional Neural Vision" to "p. 119",
                                    "05 / Audit Anomaly Vectors" to "p. 142"
                                )
                                chapters.forEach { (title, pg) ->
                                    Row(
                                        modifier = Modifier
                                            .fillMaxWidth()
                                            .padding(vertical = 5.dp),
                                        horizontalArrangement = Arrangement.SpaceBetween
                                    ) {
                                        Text(
                                            text = title,
                                            fontSize = 11.sp,
                                            fontFamily = FontFamily.Monospace,
                                            color = TextInk
                                        )
                                        Text(
                                            text = pg,
                                            fontSize = 11.sp,
                                            fontFamily = FontFamily.Monospace,
                                            color = AccentOrange
                                        )
                                    }
                                }
                            }

                            Text(
                                text = "Tap page for Back Cover →",
                                fontSize = 10.sp,
                                fontFamily = FontFamily.Monospace,
                                color = TextMuted
                            )
                        }
                    }

                    else -> {
                        // Page 3: Back Cover & Ordering on Botanical Sand Card
                        Column(
                            modifier = Modifier
                                .fillMaxSize()
                                .background(Color(0xFFEBE4D8))
                                .padding(22.dp),
                            verticalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column {
                                Text(
                                    text = "BACK COVER // WORLDWIDE EDITION",
                                    fontSize = 10.sp,
                                    fontFamily = FontFamily.Monospace,
                                    color = AccentTeal
                                )
                                Spacer(modifier = Modifier.height(10.dp))
                                Text(
                                    text = "Published by Eliva Press",
                                    fontSize = 21.sp,
                                    fontFamily = FontFamily.Serif,
                                    color = TextInk
                                )
                                Spacer(modifier = Modifier.height(10.dp))
                                Text(
                                    text = "Available globally on Amazon and Eliva Bookstore. Tested across 150+ computer science students.",
                                    fontSize = 12.sp,
                                    color = TextMuted,
                                    lineHeight = 18.sp
                                )
                            }

                            Column {
                                Box(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clip(RoundedCornerShape(30.dp))
                                        .background(AccentOrange)
                                        .clickable { onOpenAmazon() }
                                        .padding(vertical = 10.dp),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Text(
                                            text = "GET BOOK ON AMAZON",
                                            fontSize = 11.sp,
                                            fontFamily = FontFamily.Monospace,
                                            fontWeight = FontWeight.Bold,
                                            color = Color.White
                                        )
                                        Spacer(modifier = Modifier.width(6.dp))
                                        Icon(
                                            imageVector = Icons.Default.OpenInNew,
                                            contentDescription = null,
                                            tint = Color.White,
                                            modifier = Modifier.size(13.dp)
                                        )
                                    }
                                }
                                Spacer(modifier = Modifier.height(8.dp))
                                Text(
                                    text = "Tap to return to front cover ↺",
                                    fontSize = 10.sp,
                                    fontFamily = FontFamily.Monospace,
                                    color = TextMuted
                                )
                            }
                        }
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(14.dp))

        // Page Turn Controls Pill
        Row(
            modifier = Modifier
                .clip(RoundedCornerShape(30.dp))
                .background(SurfaceElevatedDark)
                .border(1.dp, HairlineDark, RoundedCornerShape(30.dp))
                .padding(horizontal = 10.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            IconButton(
                onClick = { currentPage = if (currentPage > 0) currentPage - 1 else totalPages - 1 },
                modifier = Modifier.size(28.dp)
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Filled.KeyboardArrowLeft,
                    contentDescription = "Previous page",
                    tint = AccentOrange
                )
            }

            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = Icons.Default.MenuBook,
                    contentDescription = null,
                    tint = AccentOrange,
                    modifier = Modifier.size(14.dp)
                )
                Spacer(modifier = Modifier.width(6.dp))
                Text(
                    text = when (currentPage) {
                        0 -> "COVER · HELLO AI"
                        1 -> "PAGE 01 · PREFACE"
                        2 -> "PAGE 09 · SYLLABUS"
                        else -> "BACK COVER · ISBN"
                    },
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextInk
                )
            }

            IconButton(
                onClick = { currentPage = (currentPage + 1) % totalPages },
                modifier = Modifier.size(28.dp)
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Filled.KeyboardArrowRight,
                    contentDescription = "Next page",
                    tint = AccentOrange
                )
            }
        }
    }
}
