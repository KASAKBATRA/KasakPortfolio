package com.example.kasakportfolio.ui.screens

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
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.model.PortfolioDataSource
import com.example.kasakportfolio.model.SkillCategory
import com.example.kasakportfolio.model.SkillItem
import com.example.kasakportfolio.ui.components.AuditUniverseBackdrop
import com.example.kasakportfolio.ui.theme.AccentOrange
import com.example.kasakportfolio.ui.theme.CanvasDark
import com.example.kasakportfolio.ui.theme.HairlineDark
import com.example.kasakportfolio.ui.theme.SurfaceDark
import com.example.kasakportfolio.ui.theme.SurfaceElevatedDark
import com.example.kasakportfolio.ui.theme.TextInk
import com.example.kasakportfolio.ui.theme.TextMuted
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.roundToInt
import kotlin.math.sin

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun SkillsScreen(
    modifier: Modifier = Modifier
) {
    val categories = PortfolioDataSource.skillCategories
    var selectedCategoryIndex by remember { mutableIntStateOf(0) }
    val activeCategory = categories[selectedCategoryIndex]
    var activeSkill by remember { mutableStateOf<SkillItem?>(activeCategory.skills.firstOrNull()) }

    val listState = rememberLazyListState()
    val scrollProgress by remember {
        derivedStateOf {
            val idx = listState.firstVisibleItemIndex
            val offset = listState.firstVisibleItemScrollOffset
            (0.68f + (idx * 300f + offset) / 2200f).coerceIn(0.68f, 0.98f)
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
                .testTag("skills_screen_content")
                .padding(horizontal = 20.dp),
            verticalArrangement = Arrangement.spacedBy(26.dp)
        ) {
            item {
                Spacer(modifier = Modifier.height(12.dp))
                EditorialChapterHeader(
                    number = "04",
                    stageLabel = "STAGE 03 // ORBITING NODES",
                    title = "Technical",
                    italicAccent = "Constellation"
                )
            }

            // Orbit Domain Selector Pills
            item {
                LazyRow(
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    itemsIndexed(categories) { idx, cat ->
                        val isSelected = idx == selectedCategoryIndex
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(30.dp))
                                .background(if (isSelected) AccentOrange else SurfaceDark)
                                .border(
                                    width = 1.dp,
                                    color = if (isSelected) AccentOrange else HairlineDark,
                                    shape = RoundedCornerShape(30.dp)
                                )
                                .clickable {
                                    selectedCategoryIndex = idx
                                    activeSkill = cat.skills.firstOrNull()
                                }
                                .padding(horizontal = 16.dp, vertical = 10.dp)
                        ) {
                            Text(
                                text = "0${idx + 1} / ${cat.title.uppercase()}",
                                fontSize = 11.sp,
                                fontFamily = FontFamily.Monospace,
                                fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Normal,
                                color = if (isSelected) Color.White else TextInk
                            )
                        }
                    }
                }
            }

            // Interactive Radial Constellation Stage
            item {
                OrbitalConstellationVisualizer(
                    orbitNumber = "0${selectedCategoryIndex + 1}",
                    category = activeCategory,
                    selectedSkill = activeSkill,
                    onSelectSkill = { activeSkill = it }
                )
            }

            // Active Skill Telemetry Inspection Card
            item {
                val inspected = activeSkill ?: activeCategory.skills.first()
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(24.dp))
                        .background(SurfaceDark.copy(alpha = 0.94f))
                        .border(1.dp, AccentOrange.copy(alpha = 0.5f), RoundedCornerShape(24.dp))
                        .padding(22.dp)
                        .testTag("active_skill_detail")
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "INSPECTED NODE // ${activeCategory.title.uppercase()}",
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            color = AccentOrange,
                            letterSpacing = 1.4.sp
                        )
                        Text(
                            text = "PRODUCTION-GRADE",
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            color = Color(0xFF2DD4BF)
                        )
                    }

                    Spacer(modifier = Modifier.height(8.dp))

                    Text(
                        text = inspected.name,
                        fontSize = 28.sp,
                        fontFamily = FontFamily.Serif,
                        color = TextInk
                    )

                    Spacer(modifier = Modifier.height(6.dp))

                    Text(
                        text = inspected.desc,
                        fontSize = 14.sp,
                        color = TextMuted,
                        lineHeight = 20.sp
                    )
                }
            }

            // Full Architectural Capability Ledger (Preserves all category testTags & quick scanning)
            item {
                Text(
                    text = "COMPLETE CAPABILITY LEDGER",
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    color = TextMuted,
                    letterSpacing = 1.5.sp
                )
            }

            itemsIndexed(categories) { idx, category ->
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(22.dp))
                        .background(SurfaceDark.copy(alpha = 0.88f))
                        .border(1.dp, HairlineDark, RoundedCornerShape(22.dp))
                        .padding(18.dp)
                        .testTag("skill_category_${category.title.lowercase().replace(" ", "_")}")
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "0${idx + 1} // ${category.title}",
                            fontSize = 18.sp,
                            fontFamily = FontFamily.Serif,
                            color = TextInk
                        )
                        Text(
                            text = "${category.skills.size} NODES",
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            color = AccentOrange
                        )
                    }

                    Spacer(modifier = Modifier.height(12.dp))
                    HorizontalDivider(color = HairlineDark, thickness = 1.dp)
                    Spacer(modifier = Modifier.height(12.dp))

                    FlowRow(
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        category.skills.forEach { skill ->
                            val isSelected = activeSkill?.name == skill.name
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(20.dp))
                                    .background(if (isSelected) AccentOrange else SurfaceElevatedDark)
                                    .border(
                                        width = 1.dp,
                                        color = if (isSelected) AccentOrange else HairlineDark,
                                        shape = RoundedCornerShape(20.dp)
                                    )
                                    .clickable {
                                        selectedCategoryIndex = idx
                                        activeSkill = skill
                                    }
                                    .padding(horizontal = 13.dp, vertical = 7.dp)
                            ) {
                                Text(
                                    text = skill.name,
                                    fontSize = 12.sp,
                                    fontFamily = FontFamily.Monospace,
                                    color = if (isSelected) Color.White else TextInk
                                )
                            }
                        }
                    }
                }
            }

            item {
                Spacer(modifier = Modifier.height(32.dp))
            }
        }
    }
}

@Composable
private fun OrbitalConstellationVisualizer(
    orbitNumber: String,
    category: SkillCategory,
    selectedSkill: SkillItem?,
    onSelectSkill: (SkillItem) -> Unit
) {
    val teal = Color(0xFF2DD4BF)

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(330.dp)
            .clip(RoundedCornerShape(28.dp))
            .background(SurfaceDark.copy(alpha = 0.92f))
            .border(1.dp, HairlineDark, RoundedCornerShape(28.dp)),
        contentAlignment = Alignment.Center
    ) {
        // Concentric Dashed Orbit Tracks
        Canvas(modifier = Modifier.fillMaxSize()) {
            val center = Offset(size.width / 2f, size.height / 2f)
            val dash = PathEffect.dashPathEffect(floatArrayOf(10f, 12f), 0f)

            drawCircle(
                color = AccentOrange.copy(alpha = 0.3f),
                radius = 78.dp.toPx(),
                center = center,
                style = Stroke(width = 1.5f, pathEffect = dash)
            )
            drawCircle(
                color = teal.copy(alpha = 0.25f),
                radius = 122.dp.toPx(),
                center = center,
                style = Stroke(width = 1.5f, pathEffect = dash)
            )
        }

        // Central Domain Nucleus
        Column(
            modifier = Modifier
                .size(108.dp)
                .clip(CircleShape)
                .background(CanvasDark)
                .border(1.5.dp, AccentOrange, CircleShape)
                .padding(10.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Text(
                text = "ORBIT $orbitNumber",
                fontSize = 9.sp,
                fontFamily = FontFamily.Monospace,
                color = AccentOrange
            )
            Spacer(modifier = Modifier.height(2.dp))
            Text(
                text = category.title,
                fontSize = 14.sp,
                fontFamily = FontFamily.Serif,
                color = TextInk,
                textAlign = TextAlign.Center
            )
        }

        // Orbiting Skill Nodes
        val count = category.skills.size
        category.skills.forEachIndexed { index, skill ->
            val angle = (index.toFloat() / count.coerceAtLeast(1)) * (2f * PI.toFloat()) - (PI.toFloat() / 2f)
            val radiusDp = if (index % 2 == 0) 105f else 124f
            val offsetX = (cos(angle) * radiusDp).dp
            val offsetY = (sin(angle) * (radiusDp * 0.88f)).dp
            val isSelected = selectedSkill?.name == skill.name

            Box(
                modifier = Modifier
                    .offset {
                        IntOffset(
                            x = offsetX.toPx().roundToInt(),
                            y = offsetY.toPx().roundToInt()
                        )
                    }
                    .clip(RoundedCornerShape(20.dp))
                    .background(if (isSelected) AccentOrange else CanvasDark)
                    .border(
                        width = 1.dp,
                        color = if (isSelected) AccentOrange else teal.copy(alpha = 0.65f),
                        shape = RoundedCornerShape(20.dp)
                    )
                    .clickable { onSelectSkill(skill) }
                    .padding(horizontal = 11.dp, vertical = 6.dp)
            ) {
                Text(
                    text = skill.name,
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                    color = if (isSelected) Color.White else TextInk
                )
            }
        }
    }
}
