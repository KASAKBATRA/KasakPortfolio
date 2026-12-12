package com.example.kasakportfolio.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kasakportfolio.ui.theme.ForestArch
import com.example.kasakportfolio.ui.theme.ForestGreen
import com.example.kasakportfolio.ui.theme.InterTightFontFamily
import com.example.kasakportfolio.ui.theme.OffWhiteCanvas

@Composable
fun PortfolioTopBar(
    currentScreen: PortfolioScreen,
    onScreenSelected: (PortfolioScreen) -> Unit,
    onContactClick: () -> Unit,
    onShareClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Surface(
        color = ForestGreen,
        modifier = modifier
            .fillMaxWidth()
            .statusBarsPadding()
            .testTag("portfolio_top_bar")
    ) {
        Column(modifier = Modifier.fillMaxWidth()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 14.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = "Kasak Batra",
                    fontFamily = InterTightFontFamily,
                    fontWeight = FontWeight.Bold,
                    fontSize = 16.sp,
                    color = OffWhiteCanvas,
                    modifier = Modifier
                        .clickable { onScreenSelected(PortfolioScreen.HOME) }
                        .testTag("brand_home_button")
                )

                Row(
                    horizontalArrangement = Arrangement.spacedBy(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier.horizontalScroll(rememberScrollState())
                ) {
                    val navItems = listOf(
                        "About" to PortfolioScreen.HOME,
                        "Work" to PortfolioScreen.PROJECTS,
                        "Journey" to PortfolioScreen.EXPERIENCE,
                        "Skills" to PortfolioScreen.SKILLS
                    )
                    navItems.forEach { (label, screen) ->
                        val selected = screen == currentScreen
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(999.dp))
                                .background(if (selected) ForestArch else Color.Transparent)
                                .clickable { onScreenSelected(screen) }
                                .padding(horizontal = 10.dp, vertical = 5.dp)
                                .testTag("nav_${screen.name.lowercase()}")
                        ) {
                            Text(
                                text = label,
                                fontFamily = InterTightFontFamily,
                                fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
                                fontSize = 13.sp,
                                color = if (selected) Color.White else OffWhiteCanvas.copy(alpha = 0.85f)
                            )
                        }
                    }

                    Text(
                        text = "Contact",
                        fontFamily = InterTightFontFamily,
                        fontWeight = FontWeight.Medium,
                        fontSize = 13.sp,
                        color = OffWhiteCanvas.copy(alpha = 0.85f),
                        modifier = Modifier
                            .clickable { onContactClick() }
                            .padding(horizontal = 4.dp, vertical = 5.dp)
                            .testTag("top_bar_contact_button")
                    )
                }
            }
        }
    }
}
