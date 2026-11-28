package com.example.kasakportfolio.ui.screens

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
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Visibility
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import com.example.kasakportfolio.R
import com.example.kasakportfolio.model.CertificationItem
import com.example.kasakportfolio.model.PortfolioDataSource
import com.example.kasakportfolio.model.WorkExperience
import com.example.kasakportfolio.ui.components.AuditUniverseBackdrop
import com.example.kasakportfolio.ui.theme.AccentOrange
import com.example.kasakportfolio.ui.theme.CanvasDark
import com.example.kasakportfolio.ui.theme.HairlineDark
import com.example.kasakportfolio.ui.theme.SurfaceDark
import com.example.kasakportfolio.ui.theme.SurfaceElevatedDark
import com.example.kasakportfolio.ui.theme.TextInk
import com.example.kasakportfolio.ui.theme.TextMuted

@Composable
fun ExperienceScreen(
    modifier: Modifier = Modifier
) {
    var selectedCertificate by remember { mutableStateOf<CertificationItem?>(null) }
    var previewPhoto by remember { mutableStateOf<Pair<Int, String>?>(null) }
    val listState = rememberLazyListState()

    val scrollProgress by remember {
        derivedStateOf {
            val idx = listState.firstVisibleItemIndex
            val offset = listState.firstVisibleItemScrollOffset
            (0.25f + (idx * 350f + offset) / 3200f).coerceIn(0.25f, 0.65f)
        }
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(CanvasDark)
    ) {
        AuditUniverseBackdrop(scrollProgress = scrollProgress)

        LazyColumn(
            state = listState,
            modifier = Modifier
                .fillMaxSize()
                .testTag("experience_screen_content")
                .padding(horizontal = 20.dp),
            verticalArrangement = Arrangement.spacedBy(28.dp)
        ) {
            item {
                Spacer(modifier = Modifier.height(12.dp))
                EditorialChapterHeader(
                    number = "01",
                    stageLabel = "STAGE 01 // VALIDATED LEDGER",
                    title = "Sovereign Audit &",
                    italicAccent = "Pedagogy"
                )
            }

            itemsIndexed(PortfolioDataSource.workExperiences) { index, experience ->
                EditorialWorkLedgerRow(
                    number = "0${index + 1}",
                    experience = experience
                )
            }

            item {
                Spacer(modifier = Modifier.height(8.dp))
                EditorialChapterHeader(
                    number = "05",
                    stageLabel = "ACADEMIC PEDIGREE",
                    title = "Scholastic",
                    italicAccent = "Distinction"
                )
                Spacer(modifier = Modifier.height(16.dp))
                SpaciousEducationMilestoneRow()
            }

            item {
                EditorialChapterHeader(
                    number = "05.1",
                    stageLabel = "VERIFIED CREDENTIALS",
                    title = "Certificates &",
                    italicAccent = "Honors"
                )
            }

            itemsIndexed(PortfolioDataSource.certifications) { index, cert ->
                EditorialCertificationRow(
                    number = "0${index + 1}",
                    certification = cert,
                    onClick = { selectedCertificate = cert }
                )
            }

            item {
                EditorialChapterHeader(
                    number = "05.2",
                    stageLabel = "BEYOND THE TERMINAL",
                    title = "Community &",
                    italicAccent = "Leadership"
                )
                Spacer(modifier = Modifier.height(14.dp))
                CommunityPhotoGalleryCard(
                    onPhotoClick = { resId, title -> previewPhoto = resId to title }
                )
                Spacer(modifier = Modifier.height(36.dp))
            }
        }
    }

    selectedCertificate?.let { cert ->
        CertificatePreviewDialog(
            certification = cert,
            onDismiss = { selectedCertificate = null }
        )
    }

    previewPhoto?.let { (resId, title) ->
        Dialog(onDismissRequest = { previewPhoto = null }) {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(8.dp),
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = SurfaceDark)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(title, fontSize = 15.sp, fontFamily = FontFamily.Serif, color = TextInk)
                        IconButton(onClick = { previewPhoto = null }) {
                            Icon(Icons.Default.Close, contentDescription = "Close", tint = TextMuted)
                        }
                    }
                    Image(
                        painter = painterResource(id = resId),
                        contentDescription = title,
                        contentScale = ContentScale.Fit,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(280.dp)
                            .clip(RoundedCornerShape(14.dp))
                    )
                }
            }
        }
    }
}

@Composable
fun EditorialWorkLedgerRow(
    number: String,
    experience: WorkExperience
) {
    val tealColor = Color(0xFF2DD4BF)
    val isCurrent = experience.period.contains("Present", ignoreCase = true)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(26.dp))
            .background(SurfaceDark.copy(alpha = 0.92f))
            .border(
                width = 1.dp,
                color = if (isCurrent) AccentOrange.copy(alpha = 0.45f) else HairlineDark,
                shape = RoundedCornerShape(26.dp)
            )
            .padding(22.dp)
            .testTag("work_experience_${experience.company.replace(" ", "_").lowercase()}")
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    text = number,
                    fontSize = 32.sp,
                    fontFamily = FontFamily.Serif,
                    fontWeight = FontWeight.Light,
                    color = AccentOrange
                )
                Spacer(modifier = Modifier.width(12.dp))
                Text(
                    text = experience.period.uppercase(),
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
            }

            if (isCurrent) {
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(20.dp))
                        .background(tealColor.copy(alpha = 0.15f))
                        .border(1.dp, tealColor.copy(alpha = 0.4f), RoundedCornerShape(20.dp))
                        .padding(horizontal = 10.dp, vertical = 4.dp)
                ) {
                    Text(
                        text = "● ACTIVE TENURE",
                        fontSize = 9.sp,
                        fontFamily = FontFamily.Monospace,
                        color = tealColor
                    )
                }
            }
        }

        Spacer(modifier = Modifier.height(12.dp))

        Text(
            text = experience.title,
            fontSize = 24.sp,
            fontFamily = FontFamily.Serif,
            color = TextInk
        )

        Text(
            text = "${experience.company} · ${experience.location}",
            fontSize = 14.sp,
            fontFamily = FontFamily.Serif,
            fontStyle = FontStyle.Italic,
            color = TextMuted
        )

        Spacer(modifier = Modifier.height(14.dp))
        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
        Spacer(modifier = Modifier.height(14.dp))

        Text(
            text = experience.description,
            fontSize = 14.sp,
            color = TextInk.copy(alpha = 0.9f),
            lineHeight = 21.sp
        )

        Spacer(modifier = Modifier.height(14.dp))

        experience.achievements.forEachIndexed { idx, achievement ->
            Row(
                modifier = Modifier.padding(vertical = 4.dp),
                verticalAlignment = Alignment.Top
            ) {
                Text(
                    text = "0${idx + 1}",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = AccentOrange,
                    modifier = Modifier.padding(top = 3.dp)
                )
                Spacer(modifier = Modifier.width(10.dp))
                Text(
                    text = achievement,
                    fontSize = 13.sp,
                    color = TextMuted,
                    lineHeight = 19.sp
                )
            }
        }
    }
}

@Composable
fun SpaciousEducationMilestoneRow() {
    val tealColor = Color(0xFF2DD4BF)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(26.dp))
            .background(SurfaceDark.copy(alpha = 0.92f))
            .border(1.dp, HairlineDark, RoundedCornerShape(26.dp))
            .padding(22.dp)
            .testTag("education_card"),
        verticalArrangement = Arrangement.spacedBy(18.dp)
    ) {
        Column {
            Text(
                text = "2022 – 2026 · UNIVERSITY DEGREE",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                color = AccentOrange
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = "94.5% Aggregate",
                fontSize = 36.sp,
                fontFamily = FontFamily.Serif,
                fontWeight = FontWeight.Light,
                color = TextInk
            )
            Text(
                text = "B.Tech in Artificial Intelligence & Data Science",
                fontSize = 17.sp,
                fontFamily = FontFamily.Serif,
                color = TextInk
            )
            Text(
                text = "Dr. Akhilesh Das Gupta Institute of Professional Studies",
                fontSize = 12.sp,
                color = TextMuted
            )
        }

        HorizontalDivider(color = HairlineDark, thickness = 1.dp)

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "89.0%",
                    fontSize = 26.sp,
                    fontFamily = FontFamily.Serif,
                    color = tealColor
                )
                Text(
                    text = "CBSE CLASS XII (2022)",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "84.0%",
                    fontSize = 26.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextInk
                )
                Text(
                    text = "CBSE CLASS X (2020)",
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
            }
        }
    }
}

@Composable
fun EditorialCertificationRow(
    number: String,
    certification: CertificationItem,
    onClick: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(20.dp))
            .background(SurfaceDark.copy(alpha = 0.9f))
            .border(1.dp, HairlineDark, RoundedCornerShape(20.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 18.dp, vertical = 16.dp)
            .testTag("cert_${certification.issuer.lowercase()}"),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.weight(1f)
        ) {
            Text(
                text = number,
                fontSize = 12.sp,
                fontFamily = FontFamily.Monospace,
                color = AccentOrange
            )
            Spacer(modifier = Modifier.width(12.dp))

            certification.imageRes?.let { resId ->
                Image(
                    painter = painterResource(id = resId),
                    contentDescription = certification.name,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .width(44.dp)
                        .height(32.dp)
                        .clip(RoundedCornerShape(6.dp))
                        .border(1.dp, HairlineDark, RoundedCornerShape(6.dp))
                )
                Spacer(modifier = Modifier.width(12.dp))
            }

            Column {
                Text(
                    text = certification.name,
                    fontSize = 16.sp,
                    fontFamily = FontFamily.Serif,
                    color = TextInk
                )
                Text(
                    text = buildString {
                        append("${certification.issuer} · ${certification.year}")
                        certification.note?.let { append(" · $it") }
                    },
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted
                )
            }
        }

        Icon(
            imageVector = Icons.Default.Visibility,
            contentDescription = "Inspect certificate",
            tint = AccentOrange,
            modifier = Modifier.size(18.dp)
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun CommunityPhotoGalleryCard(
    onPhotoClick: (Int, String) -> Unit
) {
    val photos = listOf(
        Triple(R.drawable.ach3, "Graphics Head · NSS", "Social outreach & visual campaigns"),
        Triple(R.drawable.ach1, "Codeveda Mentor", "Mentored 15+ hackathon teams"),
        Triple(R.drawable.ach2, "Academic Honors", "AI & Data Science recognition")
    )

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(26.dp))
            .background(SurfaceDark.copy(alpha = 0.92f))
            .border(1.dp, HairlineDark, RoundedCornerShape(26.dp))
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        FlowRow(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            PortfolioDataSource.beyondWork.forEach { role ->
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(20.dp))
                        .background(SurfaceElevatedDark)
                        .border(1.dp, HairlineDark, RoundedCornerShape(20.dp))
                        .padding(horizontal = 12.dp, vertical = 6.dp)
                ) {
                    Text(
                        text = role,
                        fontSize = 11.sp,
                        fontFamily = FontFamily.Monospace,
                        color = TextInk
                    )
                }
            }
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            photos.forEach { (resId, title, _) ->
                Column(
                    modifier = Modifier
                        .weight(1f)
                        .clip(RoundedCornerShape(14.dp))
                        .background(SurfaceElevatedDark)
                        .border(1.dp, HairlineDark, RoundedCornerShape(14.dp))
                        .clickable { onPhotoClick(resId, title) }
                ) {
                    Image(
                        painter = painterResource(id = resId),
                        contentDescription = title,
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(84.dp)
                    )
                    Text(
                        text = title,
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        color = TextInk,
                        modifier = Modifier.padding(8.dp)
                    )
                }
            }
        }
    }
}

@Composable
fun CertificatePreviewDialog(
    certification: CertificationItem,
    onDismiss: () -> Unit
) {
    Dialog(onDismissRequest = onDismiss) {
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .padding(8.dp)
                .testTag("certificate_preview_dialog"),
            shape = RoundedCornerShape(24.dp),
            colors = CardDefaults.cardColors(containerColor = SurfaceDark)
        ) {
            Column(modifier = Modifier.padding(18.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(certification.name, fontSize = 16.sp, fontFamily = FontFamily.Serif, color = TextInk)
                        Text("${certification.issuer} (${certification.year})", fontSize = 11.sp, fontFamily = FontFamily.Monospace, color = AccentOrange)
                    }
                    IconButton(onClick = onDismiss) {
                        Icon(Icons.Default.Close, contentDescription = "Close", tint = TextMuted)
                    }
                }

                Spacer(modifier = Modifier.height(12.dp))

                certification.imageRes?.let { resId ->
                    Image(
                        painter = painterResource(id = resId),
                        contentDescription = certification.name,
                        contentScale = ContentScale.Fit,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(280.dp)
                            .clip(RoundedCornerShape(14.dp))
                    )
                } ?: Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(140.dp)
                        .background(SurfaceElevatedDark, RoundedCornerShape(14.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "Verified National Qualification · ${certification.name}",
                        color = TextInk,
                        fontSize = 12.sp,
                        fontFamily = FontFamily.Monospace
                    )
                }
            }
        }
    }
}
