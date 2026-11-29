package com.example.kasakportfolio.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun PortfolioTopBar(
    currentScreen: PortfolioScreen,
    onScreenSelected: (PortfolioScreen) -> Unit,
    onContactClick: () -> Unit,
    onShareClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    // Dhiraj Chouhan's Dark Figma Workspace Toolbar (#1E1E1E)
    Surface(
        color = Color(0xFF1E1E1E),
        modifier = modifier
            .fillMaxWidth()
            .testTag("portfolio_top_bar")
    ) {
        Column(modifier = Modifier.fillMaxWidth()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 12.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                // Left: Figma Tool Icons + File Name
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier.weight(1f)
                ) {
                    // Active Move Cursor Tool Icon (#0D99FF)
                    Box(
                        modifier = Modifier
                            .size(26.dp)
                            .clip(RoundedCornerShape(4.dp))
                            .background(Color(0xFF0D99FF))
                            .clickable { onScreenSelected(PortfolioScreen.HOME) },
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "↖",
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp,
                            color = Color.White
                        )
                    }

                    Spacer(modifier = Modifier.width(4.dp))

                    // Frame / Hash Tool Icon
                    Box(
                        modifier = Modifier
                            .size(26.dp)
                            .clip(RoundedCornerShape(4.dp))
                            .background(Color(0xFF2C2C2C))
                            .clickable { onScreenSelected(PortfolioScreen.PROJECTS) },
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "#",
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            fontSize = 12.sp,
                            color = Color(0xFFB3B3B8)
                        )
                    }

                    Spacer(modifier = Modifier.width(8.dp))

                    Column(
                        modifier = Modifier
                            .clickable { onScreenSelected(PortfolioScreen.HOME) }
                            .testTag("brand_home_button")
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(
                                text = "Drafts / ",
                                fontFamily = FontFamily.Monospace,
                                fontSize = 10.sp,
                                color = Color(0xFF9E9EA6)
                            )
                            Text(
                                text = "Kasak_Portfolio_2026.fig",
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.Bold,
                                fontSize = 11.sp,
                                color = Color.White,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                modifier = Modifier
                                    .size(6.dp)
                                    .clip(CircleShape)
                                    .background(Color(0xFF14AE5C))
                            )
                            Spacer(modifier = Modifier.width(4.dp))
                            Text(
                                text = "CAG Audit & AI Canvas · 100%",
                                fontFamily = FontFamily.Monospace,
                                fontSize = 9.sp,
                                color = Color(0xFFB3B3B8)
                            )
                        }
                    }
                }

                // Right: Multiplayer Avatars + Share + Contact/Resume Button
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    // Multiplayer Avatar Stack (K, R, A)
                    Row(horizontalArrangement = Arrangement.spacedBy((-4).dp)) {
                        listOf(
                            "K" to Color(0xFF0D99FF),
                            "R" to Color(0xFFF24822),
                            "A" to Color(0xFF9747FF)
                        ).forEach { (letter, bg) ->
                            Box(
                                modifier = Modifier
                                    .size(20.dp)
                                    .clip(CircleShape)
                                    .background(bg)
                                    .border(1.dp, Color(0xFF1E1E1E), CircleShape),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    text = letter,
                                    fontFamily = FontFamily.Monospace,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 9.sp,
                                    color = Color.White
                                )
                            }
                        }
                    }

                    IconButton(
                        onClick = onShareClick,
                        modifier = Modifier
                            .size(28.dp)
                            .clip(RoundedCornerShape(4.dp))
                            .background(Color(0xFF2C2C2C))
                            .testTag("top_bar_share_button")
                    ) {
                        Icon(
                            imageVector = Icons.Default.Share,
                            contentDescription = "Share Portfolio",
                            tint = Color.White,
                            modifier = Modifier.size(14.dp)
                        )
                    }

                    // Figma Blue Share / Contact Button
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(4.dp))
                            .background(Color(0xFF0D99FF))
                            .clickable { onContactClick() }
                            .padding(horizontal = 10.dp, vertical = 6.dp)
                            .testTag("top_bar_contact_button")
                    ) {
                        Text(
                            text = "Share / Hire ↗",
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Bold,
                            fontSize = 10.sp,
                            color = Color.White
                        )
                    }
                }
            }

            // Secondary Figma Artboard Switcher Bar (#2C2C2C)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(Color(0xFF2C2C2C))
                    .horizontalScroll(rememberScrollState())
                    .padding(horizontal = 12.dp, vertical = 6.dp),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "ARTBOARDS:",
                    fontFamily = FontFamily.Monospace,
                    fontSize = 9.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF9E9EA6)
                )
                PortfolioScreen.entries.forEach { screen ->
                    val selected = screen == currentScreen
                    val frameLabel = when (screen) {
                        PortfolioScreen.HOME -> "Frame 01 // Hero_Canvas"
                        PortfolioScreen.EXPERIENCE -> "Frame 03 // Career_Flow"
                        PortfolioScreen.SKILLS -> "Frame 05 // Sys_Tokens"
                        PortfolioScreen.PROJECTS -> "❖ Case_Studies (03)"
                    }
                    val navTag = "nav_${screen.name.lowercase()}"
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(3.dp))
                            .background(
                                if (selected) Color(0xFF0D99FF) else Color(0xFF1E1E1E)
                            )
                            .border(
                                width = 1.dp,
                                color = if (selected) Color(0xFF0D99FF) else Color(0xFF3E3E42),
                                shape = RoundedCornerShape(3.dp)
                            )
                            .clickable { onScreenSelected(screen) }
                            .padding(horizontal = 8.dp, vertical = 4.dp)
                            .testTag(navTag)
                    ) {
                        Text(
                            text = frameLabel,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
                            fontSize = 10.sp,
                            color = if (selected) Color.White else Color(0xFFD4D4D8)
                        )
                    }
                }
            }

            HorizontalDivider(
                thickness = 1.dp,
                color = Color(0xFF000000)
            )
        }
    }
}
