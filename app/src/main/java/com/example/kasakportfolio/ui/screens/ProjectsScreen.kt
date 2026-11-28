package com.example.kasakportfolio.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.Canvas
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
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Code
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.OpenInNew
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.OutlinedButton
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
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.model.PortfolioDataSource
import com.example.kasakportfolio.model.ProjectItem
import com.example.kasakportfolio.ui.components.AuditUniverseBackdrop
import com.example.kasakportfolio.ui.theme.AccentOrange
import com.example.kasakportfolio.ui.theme.CanvasDark
import com.example.kasakportfolio.ui.theme.HairlineDark
import com.example.kasakportfolio.ui.theme.SurfaceDark
import com.example.kasakportfolio.ui.theme.SurfaceElevatedDark
import com.example.kasakportfolio.ui.theme.TextInk
import com.example.kasakportfolio.ui.theme.TextMuted

@Composable
fun ProjectsScreen(
    onOpenCampusHireDetail: () -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    val categories = listOf("All", "Geospatial", "Analytics", "Audit")
    var selectedCategory by remember { mutableStateOf("All") }
    val listState = rememberLazyListState()

    val scrollProgress by remember {
        derivedStateOf {
            val idx = listState.firstVisibleItemIndex
            val offset = listState.firstVisibleItemScrollOffset
            (0.45f + (idx * 350f + offset) / 2600f).coerceIn(0.45f, 0.85f)
        }
    }

    val filteredProjects = remember(selectedCategory) {
        if (selectedCategory == "All") {
            PortfolioDataSource.projects
        } else {
            PortfolioDataSource.projects.filter { it.category.contains(selectedCategory, ignoreCase = true) }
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
                .testTag("projects_screen_content")
                .padding(horizontal = 20.dp),
            verticalArrangement = Arrangement.spacedBy(28.dp)
        ) {
            item {
                Spacer(modifier = Modifier.height(12.dp))
                EditorialChapterHeader(
                    number = "02",
                    stageLabel = "STAGE 02 // ANOMALY EXTRACTION",
                    title = "Spatial Systems &",
                    italicAccent = "Engineering"
                )
            }

            item {
                LazyRow(
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .testTag("filter_chips_row")
                ) {
                    items(categories) { cat ->
                        val isSelected = selectedCategory == cat
                        FilterChip(
                            selected = isSelected,
                            onClick = { selectedCategory = cat },
                            label = {
                                Text(
                                    text = cat.uppercase(),
                                    fontSize = 11.sp,
                                    fontFamily = FontFamily.Monospace
                                )
                            },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = AccentOrange,
                                selectedLabelColor = Color.White,
                                containerColor = SurfaceDark,
                                labelColor = TextMuted
                            ),
                            border = FilterChipDefaults.filterChipBorder(
                                borderColor = if (isSelected) AccentOrange else HairlineDark,
                                selectedBorderColor = AccentOrange,
                                enabled = true,
                                selected = isSelected
                            )
                        )
                    }
                }
            }

            itemsIndexed(filteredProjects) { index, project ->
                Floating3DProjectFrame(
                    indexNumber = "0${index + 1}",
                    isEven = index % 2 == 0,
                    project = project,
                    onOpenCaseStudy = onOpenCampusHireDetail,
                    onOpenLiveUrl = {
                        project.liveUrl?.let { url ->
                            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
                            context.startActivity(intent)
                        }
                    },
                    onOpenGithub = {
                        val intent = Intent(Intent.ACTION_VIEW, Uri.parse(project.githubUrl))
                        context.startActivity(intent)
                    }
                )
            }

            item {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(22.dp))
                        .background(SurfaceDark.copy(alpha = 0.9f))
                        .border(1.dp, HairlineDark, RoundedCornerShape(22.dp))
                        .clickable {
                            val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://github.com/KASAKBATRA"))
                            context.startActivity(intent)
                        }
                        .padding(18.dp)
                        .testTag("btn_view_all_github"),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.Center
                ) {
                    Icon(Icons.Default.Code, contentDescription = null, tint = AccentOrange)
                    Spacer(modifier = Modifier.width(10.dp))
                    Text(
                        text = "GITHUB ARCHIVE // @KASAKBATRA",
                        fontSize = 12.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = TextInk
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Icon(Icons.Default.OpenInNew, contentDescription = null, tint = AccentOrange, modifier = Modifier.size(14.dp))
                }
                Spacer(modifier = Modifier.height(36.dp))
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun Floating3DProjectFrame(
    indexNumber: String,
    isEven: Boolean,
    project: ProjectItem,
    onOpenCaseStudy: () -> Unit,
    onOpenLiveUrl: () -> Unit,
    onOpenGithub: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .graphicsLayer {
                cameraDistance = 16f * density
                rotationY = if (isEven) 2.5f else -2.5f
                rotationX = 1.2f
            }
            .clip(RoundedCornerShape(26.dp))
            .background(SurfaceDark.copy(alpha = 0.93f))
            .border(1.dp, HairlineDark, RoundedCornerShape(26.dp))
            .testTag("project_card_${project.id}")
    ) {
        // Browser Window Chrome Top Bar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(SurfaceElevatedDark)
                .padding(horizontal = 16.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                Box(modifier = Modifier.size(8.dp).clip(CircleShape).background(AccentOrange))
                Box(modifier = Modifier.size(8.dp).clip(CircleShape).background(Color(0xFFF59E0B)))
                Box(modifier = Modifier.size(8.dp).clip(CircleShape).background(Color(0xFF2DD4BF)))
            }
            Text(
                text = if (project.id == "audit_analytics") "illustrative-workflow // cag" else "${project.id}.system",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                color = TextMuted
            )
            Text(
                text = indexNumber,
                fontSize = 11.sp,
                fontFamily = FontFamily.Monospace,
                color = AccentOrange,
                fontWeight = FontWeight.Bold
            )
        }

        // Visual Mockup Canvas / Image Preview
        if (project.imageRes != null) {
            Image(
                painter = painterResource(id = project.imageRes),
                contentDescription = project.title,
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(175.dp)
            )
        } else {
            IllustrativeSystemDiagram(projectId = project.id)
        }

        // Editorial Project Copy
        Column(modifier = Modifier.padding(22.dp)) {
            Text(
                text = "$indexNumber // ${project.category.uppercase()}",
                fontSize = 10.sp,
                fontFamily = FontFamily.Monospace,
                color = AccentOrange,
                letterSpacing = 1.4.sp
            )

            Spacer(modifier = Modifier.height(6.dp))

            Text(
                text = project.title,
                fontSize = 26.sp,
                fontFamily = FontFamily.Serif,
                color = TextInk
            )

            Spacer(modifier = Modifier.height(10.dp))

            Text(
                text = project.description,
                fontSize = 13.sp,
                color = TextMuted,
                lineHeight = 20.sp
            )

            Spacer(modifier = Modifier.height(16.dp))

            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                project.techStack.forEach { tech ->
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(20.dp))
                            .background(SurfaceElevatedDark)
                            .border(1.dp, HairlineDark, RoundedCornerShape(20.dp))
                            .padding(horizontal = 10.dp, vertical = 4.dp)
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

            Spacer(modifier = Modifier.height(16.dp))
            HorizontalDivider(color = HairlineDark, thickness = 1.dp)
            Spacer(modifier = Modifier.height(16.dp))

            if (project.id == "audit_analytics") {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(14.dp))
                        .background(SurfaceElevatedDark)
                        .border(1.dp, Color(0xFFF59E0B).copy(alpha = 0.35f), RoundedCornerShape(14.dp))
                        .padding(horizontal = 14.dp, vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        imageVector = Icons.Default.Lock,
                        contentDescription = null,
                        tint = Color(0xFFF59E0B),
                        modifier = Modifier.size(14.dp)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = "Confidential CAG Pipeline · Illustrative Workflow",
                        fontSize = 11.sp,
                        fontFamily = FontFamily.Monospace,
                        color = AccentOrange
                    )
                }
            } else {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    if (project.hasCaseStudy) {
                        Button(
                            onClick = onOpenCaseStudy,
                            modifier = Modifier
                                .weight(1f)
                                .height(44.dp)
                                .testTag("btn_case_study_${project.id}"),
                            shape = RoundedCornerShape(22.dp),
                            colors = ButtonDefaults.buttonColors(containerColor = AccentOrange)
                        ) {
                            Text(
                                text = "Case Study",
                                fontSize = 11.sp,
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.Bold,
                                color = Color.White
                            )
                        }
                    } else if (project.liveUrl != null) {
                        Button(
                            onClick = onOpenLiveUrl,
                            modifier = Modifier
                                .weight(1f)
                                .height(44.dp)
                                .testTag("btn_live_demo_${project.id}"),
                            shape = RoundedCornerShape(22.dp),
                            colors = ButtonDefaults.buttonColors(containerColor = AccentOrange)
                        ) {
                            Text(
                                text = "Live Demo",
                                fontSize = 11.sp,
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.Bold,
                                color = Color.White
                            )
                        }
                    }

                    OutlinedButton(
                        onClick = onOpenGithub,
                        modifier = Modifier
                            .weight(1f)
                            .height(44.dp)
                            .testTag("btn_github_${project.id}"),
                        shape = RoundedCornerShape(22.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Default.Code,
                            contentDescription = null,
                            tint = AccentOrange,
                            modifier = Modifier.size(14.dp)
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(
                            text = "Source Code",
                            fontSize = 11.sp,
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
private fun IllustrativeSystemDiagram(projectId: String) {
    val teal = Color(0xFF0D9488)
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(155.dp)
            .background(SurfaceElevatedDark),
        contentAlignment = Alignment.Center
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height
            if (projectId == "mapmywork") {
                // Geospatial cluster rings & nodes
                drawCircle(color = teal.copy(alpha = 0.25f), radius = 58f, center = Offset(w * 0.35f, h * 0.5f), style = Stroke(1.5f))
                drawCircle(color = AccentOrange.copy(alpha = 0.35f), radius = 42f, center = Offset(w * 0.65f, h * 0.45f), style = Stroke(1.5f))
                drawLine(color = teal.copy(alpha = 0.4f), start = Offset(w * 0.35f, h * 0.5f), end = Offset(w * 0.65f, h * 0.45f), strokeWidth = 2f)
                drawCircle(color = teal, radius = 8f, center = Offset(w * 0.35f, h * 0.5f))
                drawCircle(color = AccentOrange, radius = 10f, center = Offset(w * 0.65f, h * 0.45f))
            } else {
                // KNIME / AWS S3 Audit Pipeline nodes
                val y = h * 0.5f
                val xs = listOf(w * 0.2f, w * 0.4f, w * 0.6f, w * 0.8f)
                for (i in 0 until xs.size - 1) {
                    drawLine(
                        color = AccentOrange.copy(alpha = 0.45f),
                        start = Offset(xs[i], y),
                        end = Offset(xs[i + 1], y),
                        strokeWidth = 2.5f
                    )
                }
                xs.forEachIndexed { idx, xPos ->
                    drawCircle(
                        color = if (idx % 2 == 0) AccentOrange else teal,
                        radius = 12f,
                        center = Offset(xPos, y)
                    )
                }
            }
        }
        Text(
            text = if (projectId == "mapmywork") "GIS WORKFORCE CLUSTER ENGINE" else "ILLUSTRATIVE WORKFLOW // NREGA · GEM → AWS S3",
            fontSize = 10.sp,
            fontFamily = FontFamily.Monospace,
            color = TextMuted,
            modifier = Modifier
                .align(Alignment.BottomStart)
                .padding(12.dp)
        )
    }
}
