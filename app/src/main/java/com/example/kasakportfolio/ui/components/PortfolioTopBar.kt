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
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.ui.theme.ElectricViolet
import com.example.kasakportfolio.ui.theme.HairlineUniverse
import com.example.kasakportfolio.ui.theme.IcyBlue
import com.example.kasakportfolio.ui.theme.MidnightBg
import com.example.kasakportfolio.ui.theme.ObsidianSurface
import com.example.kasakportfolio.ui.theme.SoftLavender
import com.example.kasakportfolio.ui.theme.TextMutedUniverse
import com.example.kasakportfolio.ui.theme.TextPrimaryUniverse
import com.example.kasakportfolio.ui.theme.TextSecondaryUniverse

@Composable
fun PortfolioTopBar(
    currentScreen: PortfolioScreen,
    onScreenSelected: (PortfolioScreen) -> Unit,
    onContactClick: () -> Unit,
    onShareClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Surface(
        color = MidnightBg.copy(alpha = 0.94f),
        modifier = modifier
            .fillMaxWidth()
            .statusBarsPadding()
            .testTag("portfolio_top_bar")
    ) {
        Column(modifier = Modifier.fillMaxWidth()) {
            // Top subtle luminous hairline
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(
                        Brush.horizontalGradient(
                            listOf(ElectricViolet, SoftLavender, IcyBlue)
                        )
                    )
                    .padding(top = 1.5.dp)
            )

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                // Minimal Monogram
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .clickable { onScreenSelected(PortfolioScreen.HOME) }
                        .testTag("brand_home_button")
                ) {
                    Box(
                        modifier = Modifier
                            .size(8.dp)
                            .clip(CircleShape)
                            .background(ElectricViolet)
                    )
                    Spacer(modifier = Modifier.width(10.dp))
                    Column {
                        Text(
                            text = "KASAK BATRA",
                            fontFamily = FontFamily.SansSerif,
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp,
                            letterSpacing = 1.8.sp,
                            color = TextPrimaryUniverse
                        )
                        Text(
                            text = "AI · DATA SCIENCE · CAG AUDIT",
                            fontFamily = FontFamily.Monospace,
                            fontSize = 9.sp,
                            letterSpacing = 1.2.sp,
                            color = TextMutedUniverse
                        )
                    }
                }

                // Right Actions
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    IconButton(
                        onClick = onShareClick,
                        modifier = Modifier
                            .size(34.dp)
                            .clip(CircleShape)
                            .background(ObsidianSurface)
                            .border(1.dp, HairlineUniverse, CircleShape)
                            .testTag("top_bar_share_button")
                    ) {
                        Icon(
                            imageVector = Icons.Default.Share,
                            contentDescription = "Share Portfolio",
                            tint = SoftLavender,
                            modifier = Modifier.size(15.dp)
                        )
                    }

                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(999.dp))
                            .background(ElectricViolet)
                            .clickable { onContactClick() }
                            .padding(horizontal = 14.dp, vertical = 7.dp)
                            .testTag("top_bar_contact_button")
                    ) {
                        Text(
                            text = "CONTACT ↗",
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 10.sp,
                            letterSpacing = 1.sp,
                            color = Color.White
                        )
                    }
                }
            }

            // Minimal Navigation Pills Row
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState())
                    .padding(horizontal = 16.dp, vertical = 6.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                PortfolioScreen.entries.forEach { screen ->
                    val selected = screen == currentScreen
                    val label = when (screen) {
                        PortfolioScreen.HOME -> "01 · UNIVERSE"
                        PortfolioScreen.EXPERIENCE -> "02 · EXPERIENCE"
                        PortfolioScreen.PROJECTS -> "03 · PROJECTS"
                        PortfolioScreen.SKILLS -> "04 · CONSTELLATION"
                    }
                    val navTag = "nav_${screen.name.lowercase()}"

                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(999.dp))
                            .background(
                                if (selected) ElectricViolet.copy(alpha = 0.2f)
                                else Color.White.copy(alpha = 0.03f)
                            )
                            .border(
                                width = 1.dp,
                                color = if (selected) ElectricViolet else HairlineUniverse,
                                shape = RoundedCornerShape(999.dp)
                            )
                            .clickable { onScreenSelected(screen) }
                            .padding(horizontal = 12.dp, vertical = 6.dp)
                            .testTag(navTag)
                    ) {
                        Text(
                            text = label,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
                            fontSize = 10.sp,
                            letterSpacing = 1.sp,
                            color = if (selected) TextPrimaryUniverse else TextSecondaryUniverse
                        )
                    }
                }
            }

            HorizontalDivider(thickness = 1.dp, color = HairlineUniverse)
        }
    }
}
