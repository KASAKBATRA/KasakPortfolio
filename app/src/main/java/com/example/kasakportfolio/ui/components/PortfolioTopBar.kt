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
import androidx.compose.material.icons.filled.Mail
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
import com.example.kasakportfolio.ui.theme.HairlineDark
import com.example.kasakportfolio.ui.theme.SurfaceDark
import com.example.kasakportfolio.ui.theme.SurfaceElevatedDark
import com.example.kasakportfolio.ui.theme.TextInk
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
        Triple(PortfolioScreen.EXPERIENCE, "01 Experience", "nav_experience"),
        Triple(PortfolioScreen.PROJECTS, "02 Projects", "nav_projects"),
        Triple(PortfolioScreen.SKILLS, "03 Skills", "nav_skills")
    )

    Column(
        modifier = modifier
            .fillMaxWidth()
            .statusBarsPadding()
            .padding(horizontal = 14.dp, vertical = 10.dp)
            .testTag("portfolio_top_bar")
    ) {
        // Floating Web Pill Header (Glassmorphic Cream Pill — No Android App Bar Chrome)
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(28.dp))
                .background(SurfaceDark.copy(alpha = 0.94f))
                .border(1.dp, HairlineDark, RoundedCornerShape(28.dp))
                .padding(horizontal = 16.dp, vertical = 10.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                // Clean Brand Logo: "Kasak" (No dot, no period, no / CAG AUDIT)
                Text(
                    text = "Kasak",
                    color = TextInk,
                    fontSize = 23.sp,
                    fontFamily = FontFamily.Serif,
                    fontWeight = FontWeight.Normal,
                    modifier = Modifier
                        .clickable { onScreenSelected(PortfolioScreen.HOME) }
                        .padding(vertical = 2.dp)
                )

                // Right Web Actions: Get in touch pill & Share
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(20.dp))
                            .background(AccentOrange)
                            .clickable(onClick = onContactClick)
                            .padding(horizontal = 12.dp, vertical = 6.dp)
                            .testTag("action_contact")
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(
                                imageVector = Icons.Default.Mail,
                                contentDescription = "Contact Kasak",
                                tint = Color.White,
                                modifier = Modifier.size(13.dp)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                text = "LET'S TALK",
                                color = Color.White,
                                fontSize = 10.sp,
                                fontFamily = FontFamily.Monospace,
                                fontWeight = FontWeight.Bold,
                                letterSpacing = 1.sp
                            )
                        }
                    }

                    Box(
                        modifier = Modifier
                            .size(32.dp)
                            .clip(CircleShape)
                            .background(SurfaceElevatedDark)
                            .border(1.dp, HairlineDark, CircleShape)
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

            // Horizontal Web Section Navigation Pills inside the floating header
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
                            .clip(RoundedCornerShape(18.dp))
                            .background(
                                if (isSelected) AccentOrange.copy(alpha = 0.15f)
                                else SurfaceElevatedDark.copy(alpha = 0.7f)
                            )
                            .border(
                                width = 1.dp,
                                color = if (isSelected) AccentOrange else HairlineDark,
                                shape = RoundedCornerShape(18.dp)
                            )
                            .clickable { onScreenSelected(screen) }
                            .padding(horizontal = 12.dp, vertical = 6.dp)
                            .testTag(tag)
                    ) {
                        Text(
                            text = label,
                            fontSize = 11.sp,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                            color = if (isSelected) AccentOrange else TextMuted
                        )
                    }
                }
            }
        }
    }
}
