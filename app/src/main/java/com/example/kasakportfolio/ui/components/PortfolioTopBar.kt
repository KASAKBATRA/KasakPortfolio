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
        Triple(PortfolioScreen.HOME, "00 Index", "nav_home"),
        Triple(PortfolioScreen.EXPERIENCE, "01 Experience", "nav_experience"),
        Triple(PortfolioScreen.PROJECTS, "02 Projects", "nav_projects"),
        Triple(PortfolioScreen.SKILLS, "04 Skills", "nav_skills")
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
                .padding(horizontal = 20.dp, vertical = 14.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Editorial Masthead Brand: "Kasak." with tomato red period
            Text(
                text = buildAnnotatedString {
                    append("Kasak")
                    withStyle(SpanStyle(color = AccentOrange)) {
                        append(".")
                    }
                },
                color = TextInk,
                fontSize = 24.sp,
                fontFamily = FontFamily.Serif,
                fontWeight = FontWeight.Normal,
                modifier = Modifier.clickable { onScreenSelected(PortfolioScreen.HOME) }
            )

            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Box(
                    modifier = Modifier
                        .border(1.dp, TextInk)
                        .clickable(onClick = onContactClick)
                        .padding(horizontal = 12.dp, vertical = 6.dp)
                        .testTag("action_contact")
                ) {
                    Text(
                        text = "06 — CONTACT",
                        color = TextInk,
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.SemiBold,
                        letterSpacing = 1.2.sp
                    )
                }

                Box(
                    modifier = Modifier
                        .size(30.dp)
                        .border(1.dp, HairlineDark)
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

        HorizontalDivider(color = HairlineDark, thickness = 1.dp)

        // Monospace Section Index Bar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = 20.dp, vertical = 9.dp)
                .testTag("portfolio_bottom_nav"),
            horizontalArrangement = Arrangement.spacedBy(18.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            navLinks.forEach { (screen, label, tag) ->
                val isSelected = currentScreen == screen
                val parts = label.split(" ")
                Row(
                    modifier = Modifier
                        .clickable { onScreenSelected(screen) }
                        .padding(vertical = 2.dp)
                        .testTag(tag),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = parts.firstOrNull() ?: "",
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        color = if (isSelected) AccentOrange else TextLabelMuted
                    )
                    Spacer(modifier = Modifier.width(5.dp))
                    Text(
                        text = parts.drop(1).joinToString(" ").uppercase(),
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Normal,
                        color = if (isSelected) AccentOrange else TextMuted,
                        letterSpacing = 1.1.sp
                    )
                }
            }
        }

        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
    }
}
