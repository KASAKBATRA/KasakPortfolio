package com.example.kasakportfolio

import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.Crossfade
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import com.example.kasakportfolio.ui.components.PortfolioScreen
import com.example.kasakportfolio.ui.components.PortfolioTopBar
import com.example.kasakportfolio.ui.screens.CampusHireDetailScreen
import com.example.kasakportfolio.ui.screens.ContactDialog
import com.example.kasakportfolio.ui.screens.ExperienceScreen
import com.example.kasakportfolio.ui.screens.HomeScreen
import com.example.kasakportfolio.ui.screens.ProjectsScreen
import com.example.kasakportfolio.ui.screens.SkillsScreen
import com.example.kasakportfolio.ui.theme.KasakPortfolioTheme
import com.example.kasakportfolio.ui.theme.OffWhiteCanvas

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            KasakPortfolioTheme {
                PortfolioApp()
            }
        }
    }
}

@Composable
fun PortfolioApp() {
    val context = LocalContext.current
    var currentScreen by remember { mutableStateOf(PortfolioScreen.HOME) }
    var isCampusHireDetailOpen by remember { mutableStateOf(false) }
    var showContactDialog by remember { mutableStateOf(false) }

    if (currentScreen != PortfolioScreen.HOME && !isCampusHireDetailOpen) {
        BackHandler {
            currentScreen = PortfolioScreen.HOME
        }
    }

    if (isCampusHireDetailOpen) {
        CampusHireDetailScreen(
            onBack = { isCampusHireDetailOpen = false }
        )
    } else {
        Scaffold(
            modifier = Modifier
                .fillMaxSize()
                .testTag("portfolio_scaffold"),
            containerColor = OffWhiteCanvas,
            topBar = {
                PortfolioTopBar(
                    currentScreen = currentScreen,
                    onScreenSelected = { screen ->
                        currentScreen = screen
                    },
                    onContactClick = { showContactDialog = true },
                    onShareClick = {
                        val sendIntent = Intent().apply {
                            action = Intent.ACTION_SEND
                            putExtra(
                                Intent.EXTRA_TEXT,
                                "Kasak Batra — Data analytics, machine learning, web building and teaching: https://portfoliokasak.netlify.app/"
                            )
                            type = "text/plain"
                        }
                        context.startActivity(Intent.createChooser(sendIntent, "Share Kasak Batra"))
                    }
                )
            }
        ) { innerPadding ->
            Crossfade(
                targetState = currentScreen,
                label = "screen_crossfade",
                modifier = Modifier.padding(innerPadding)
            ) { screen ->
                when (screen) {
                    PortfolioScreen.HOME -> HomeScreen(
                        onNavigate = { currentScreen = it },
                        onContactClick = { showContactDialog = true },
                        onOpenCampusHireDetail = { isCampusHireDetailOpen = true }
                    )
                    PortfolioScreen.EXPERIENCE -> ExperienceScreen()
                    PortfolioScreen.SKILLS -> SkillsScreen()
                    PortfolioScreen.PROJECTS -> ProjectsScreen(
                        onOpenCampusHireDetail = { isCampusHireDetailOpen = true }
                    )
                }
            }
        }
    }

    if (showContactDialog) {
        ContactDialog(
            onDismiss = { showContactDialog = false }
        )
    }
}
