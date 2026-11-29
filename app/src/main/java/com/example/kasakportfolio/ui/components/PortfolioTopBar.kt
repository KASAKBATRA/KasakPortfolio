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
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.ui.theme.AccentOrange
import com.example.kasakportfolio.ui.theme.CanvasAlabaster
import com.example.kasakportfolio.ui.theme.HairlineDark
import com.example.kasakportfolio.ui.theme.SurfaceCream
import com.example.kasakportfolio.ui.theme.SurfaceSand
import com.example.kasakportfolio.ui.theme.TextInk
import com.example.kasakportfolio.ui.theme.TextLabelMuted
import com.example.kasakportfolio.ui.theme.TextMuted

@Composable
fun PortfolioTopBar(
    currentScreen: PortfolioScreen,
    onScreenSelected: (PortfolioScreen) -> Unit,
    onContactClick: () -> Unit,
    onShareClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val navLinks = listOf(
        Triple(PortfolioScreen.HOME, "Overview", "nav_home"),
        Triple(PortfolioScreen.PROJECTS, "Case Studies", "nav_projects"),
        Triple(PortfolioScreen.EXPERIENCE, "Experience", "nav_experience"),
        Triple(PortfolioScreen.SKILLS, "Stack", "nav_skills")
    )

    Column(
        modifier = modifier
            .fillMaxWidth()
            .background(CanvasAlabaster)
            .statusBarsPadding()
            .padding(horizontal = 14.dp, vertical = 8.dp)
            .testTag("portfolio_top_bar")
    ) {
        // Framer / Wall of Portfolios Floating Rounded Pill Dock
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(28.dp))
                .background(SurfaceCream)
                .border(1.dp, HairlineDark, RoundedCornerShape(28.dp))
                .padding(horizontal = 14.dp, vertical = 10.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                // Left Monogram Circle + Identity
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier.clickable { onScreenSelected(PortfolioScreen.HOME) }
                ) {
                    Box(
                        modifier = Modifier
                            .size(32.dp)
                            .clip(CircleShape)
                            .background(TextInk),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "K",
                            fontSize = 14.sp,
                            fontWeight = FontWeight.ExtraBold,
                            color = Color.White
                        )
                    }
                    Spacer(modifier = Modifier.width(10.dp))
                    Column {
                        Text(
                            text = "Kasak",
                            fontSize = 15.sp,
                            fontWeight = FontWeight.ExtraBold,
                            color = TextInk
                        )
                        Text(
                            text = "AI & Data · CAG of India",
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            color = TextLabelMuted
                        )
                    }
                }

                // Right Coral CTA Pill & Share Button
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(AccentOrange)
                            .clickable(onClick = onContactClick)
                            .padding(horizontal = 14.dp, vertical = 7.dp)
                            .testTag("action_contact")
                    ) {
                        Text(
                            text = "Let's Talk ↗",
                            color = Color.White,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }

                    Box(
                        modifier = Modifier
                            .size(32.dp)
                            .clip(CircleShape)
                            .background(SurfaceSand)
                            .clickable(onClick = onShareClick)
                            .testTag("action_share"),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = Icons.Default.Share,
                            contentDescription = "Share Portfolio",
                            tint = TextInk,
                            modifier = Modifier.size(14.dp)
                        )
                    }
                }
            }

            // Pill Navigation Tabs
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 8.dp)
                    .horizontalScroll(rememberScrollState())
                    .testTag("portfolio_bottom_nav"),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                navLinks.forEach { (screen, label, tag) ->
                    val isSelected = currentScreen == screen
                    Box(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(if (isSelected) TextInk else SurfaceSand)
                            .clickable { onScreenSelected(screen) }
                            .padding(horizontal = 14.dp, vertical = 6.dp)
                            .testTag(tag)
                    ) {
                        Text(
                            text = label,
                            fontSize = 11.sp,
                            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                            color = if (isSelected) Color.White else TextMuted
                        )
                    }
                }
            }
        }
    }
}
