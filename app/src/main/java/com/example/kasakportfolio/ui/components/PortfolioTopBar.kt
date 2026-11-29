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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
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
import com.example.kasakportfolio.ui.theme.HairlineDark
import com.example.kasakportfolio.ui.theme.SurfaceCream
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
        Triple(PortfolioScreen.HOME, "01 3D Deck", "nav_home"),
        Triple(PortfolioScreen.EXPERIENCE, "02 Experience", "nav_experience"),
        Triple(PortfolioScreen.PROJECTS, "03 Projects", "nav_projects"),
        Triple(PortfolioScreen.SKILLS, "05 Skills", "nav_skills")
    )

    Column(
        modifier = modifier
            .fillMaxWidth()
            .background(SurfaceCream)
            .statusBarsPadding()
            .testTag("portfolio_top_bar")
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 18.dp, vertical = 12.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // 3D Tech Brand Header: "KASAK / AI & DATA SCIENCE / 3D DECK"
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .weight(1f)
                    .clickable { onScreenSelected(PortfolioScreen.HOME) }
            ) {
                Box(
                    modifier = Modifier
                        .size(26.dp)
                        .clip(RoundedCornerShape(7.dp))
                        .background(
                            Brush.linearGradient(
                                colors = listOf(AccentOrange, AccentMustard)
                            )
                        ),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "3D",
                        fontSize = 9.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.ExtraBold,
                        color = Color.White
                    )
                }
                Spacer(modifier = Modifier.width(9.dp))
                Text(
                    text = buildAnnotatedString {
                        withStyle(SpanStyle(color = TextInk, fontWeight = FontWeight.ExtraBold)) {
                            append("KASAK")
                        }
                        withStyle(SpanStyle(color = AccentOrange, fontWeight = FontWeight.Bold)) {
                            append(" / ")
                        }
                        withStyle(SpanStyle(color = TextInk, fontWeight = FontWeight.SemiBold)) {
                            append("AI & DATA SCIENCE")
                        }
                        withStyle(SpanStyle(color = AccentMustard, fontWeight = FontWeight.Bold)) {
                            append(" / 3D")
                        }
                    },
                    fontSize = 11.sp,
                    fontFamily = FontFamily.Monospace,
                    letterSpacing = 0.8.sp
                )
            }

            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(8.dp))
                        .background(TextInk)
                        .clickable(onClick = onContactClick)
                        .padding(horizontal = 10.dp, vertical = 6.dp)
                        .testTag("action_contact")
                ) {
                    Text(
                        text = "SLIDE 07 // CONTACT",
                        color = Color(0xFF38BDF8),
                        fontSize = 9.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        letterSpacing = 0.8.sp
                    )
                }

                Box(
                    modifier = Modifier
                        .size(30.dp)
                        .clip(RoundedCornerShape(8.dp))
                        .border(1.dp, HairlineDark, RoundedCornerShape(8.dp))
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

        // Slide Deck Chapter Pills
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = 18.dp, vertical = 8.dp)
                .testTag("portfolio_bottom_nav"),
            horizontalArrangement = Arrangement.spacedBy(10.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            navLinks.forEach { (screen, label, tag) ->
                val isSelected = currentScreen == screen
                val parts = label.split(" ")
                Row(
                    modifier = Modifier
                        .clip(RoundedCornerShape(8.dp))
                        .background(if (isSelected) TextInk else Color(0xFFF1F5F9))
                        .clickable { onScreenSelected(screen) }
                        .padding(horizontal = 10.dp, vertical = 5.dp)
                        .testTag(tag),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = parts.firstOrNull() ?: "",
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                        color = if (isSelected) Color(0xFF38BDF8) else AccentOrange
                    )
                    Spacer(modifier = Modifier.width(5.dp))
                    Text(
                        text = parts.drop(1).joinToString(" ").uppercase(),
                        fontSize = 10.sp,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                        color = if (isSelected) Color.White else TextMuted,
                        letterSpacing = 0.8.sp
                    )
                }
            }
        }

        HorizontalDivider(color = HairlineDark, thickness = 1.dp)
    }
}
