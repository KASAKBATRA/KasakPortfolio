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
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.ui.theme.AccentMustard
import com.example.kasakportfolio.ui.theme.AccentOrange
import com.example.kasakportfolio.ui.theme.CanvasAlabaster
import com.example.kasakportfolio.ui.theme.HairlineDark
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
        Triple(PortfolioScreen.HOME, "AUD-00 Ledger", "nav_home"),
        Triple(PortfolioScreen.EXPERIENCE, "AUD-01 Experience", "nav_experience"),
        Triple(PortfolioScreen.PROJECTS, "AUD-02 Projects", "nav_projects"),
        Triple(PortfolioScreen.SKILLS, "AUD-04 Skills", "nav_skills")
    )

    Column(
        modifier = modifier
            .fillMaxWidth()
            .background(CanvasAlabaster)
            .statusBarsPadding()
            .testTag("portfolio_top_bar")
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp, vertical = 13.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Report Header Left: "KASAK / AI & DATA SCIENCE / PORTFOLIO"
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .weight(1f)
                    .clickable { onScreenSelected(PortfolioScreen.HOME) }
            ) {
                Box(
                    modifier = Modifier
                        .size(7.dp)
                        .background(AccentOrange)
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = buildAnnotatedString {
                        withStyle(SpanStyle(color = TextInk, fontWeight = FontWeight.Bold)) {
                            append("KASAK")
                        }
                        withStyle(SpanStyle(color = AccentOrange, fontWeight = FontWeight.Bold)) {
                            append(" / ")
                        }
                        withStyle(SpanStyle(color = TextInk, fontWeight = FontWeight.Medium)) {
                            append("AI & DATA SCIENCE")
                        }
                        withStyle(SpanStyle(color = AccentOrange, fontWeight = FontWeight.Bold)) {
                            append(" / ")
                        }
                        withStyle(SpanStyle(color = TextLabelMuted, fontWeight = FontWeight.Normal)) {
                            append("PORTFOLIO")
                        }
                    },
                    fontSize = 10.sp,
                    fontFamily = FontFamily.Monospace,
                    letterSpacing = 1.sp
                )
            }

            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Box(
                    modifier = Modifier
                        .border(1.dp, TextInk)
                        .clickable(onClick = onContactClick)
                        .padding(horizontal = 10.dp, vertical = 5.dp)
                        .testTag("action_contact")
                ) {
                    Text(
                        text = "AUD-06",
                        color = TextInk,
                        fontSize = 9.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        letterSpacing = 1.sp
                    )
                }

                Box(
                    modifier = Modifier
                        .size(28.dp)
                        .border(1.dp, HairlineDark)
                        .clickable(onClick = onShareClick)
                        .testTag("action_share"),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.Default.Share,
                        contentDescription = "Share Portfolio",
                        tint = TextInk,
                        modifier = Modifier.size(13.dp)
                    )
                }
            }
        }

        HorizontalDivider(color = TextInk, thickness = 1.dp)

        // Monospace Section Anchor Reference Bar (AUD-00 .. AUD-04)
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = 20.dp, vertical = 8.dp)
                .testTag("portfolio_bottom_nav"),
            horizontalArrangement = Arrangement.spacedBy(14.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            navLinks.forEach { (screen, label, tag) ->
                val isSelected = currentScreen == screen
                val parts = label.split(" ")
                Row(
                    modifier = Modifier
                        .background(if (isSelected) AccentMustard else CanvasAlabaster)
                        .clickable { onScreenSelected(screen) }
                        .padding(horizontal = 6.dp, vertical = 3.dp)
                        .testTag(tag),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = parts.firstOrNull() ?: "",
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = AccentOrange
                    )
                    Spacer(modifier = Modifier.width(5.dp))
                    Text(
                        text = parts.drop(1).joinToString(" ").uppercase(),
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                        color = TextInk,
                        letterSpacing = 1.sp
                    )
                }
            }
        }

        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
    }
}
