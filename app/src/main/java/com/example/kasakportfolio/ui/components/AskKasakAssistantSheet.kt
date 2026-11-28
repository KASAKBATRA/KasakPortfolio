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
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Forum
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import com.example.kasakportfolio.ui.theme.AccentOrange
import com.example.kasakportfolio.ui.theme.AccentTeal
import com.example.kasakportfolio.ui.theme.CanvasAlabaster
import com.example.kasakportfolio.ui.theme.HairlineDark
import com.example.kasakportfolio.ui.theme.SurfaceDark
import com.example.kasakportfolio.ui.theme.SurfaceElevatedDark
import com.example.kasakportfolio.ui.theme.TextInk
import com.example.kasakportfolio.ui.theme.TextMuted

data class AssistantChatBubble(
    val id: String,
    val isUser: Boolean,
    val text: String
)

private val QUICK_PROMPTS = listOf(
    "What is Kasak's role at CAG?",
    "Tell me about Hello AI book",
    "MapMyWork & CampusHire",
    "GATE 2026 & UGC NET",
    "How to contact Kasak?"
)

private fun generateGroundedAnswer(rawInput: String): String {
    val q = rawInput.lowercase().trim()
    return when {
        q == "hi" || q == "hie" || q == "hey" || q.startsWith("hi ") || q.startsWith("hello") || q.startsWith("namaste") ->
            "Hey there! 👋 Welcome to Kasak Batra's portfolio. I can tell you about her remote audit work at CAG, her published book 'Hello AI', her 94.5% B.Tech distinction, or her machine learning systems. What would you like to explore?"

        q.startsWith("hmm") || q == "ok" || q == "okay" || q.contains("kaise ho") || q.contains("how are you") ->
            "Main bilkul badiya hoon! 😊 Feel free to ask about Kasak's KNIME data pipelines at CAG, her MapMyWork GIS project, or her GATE 2026 & UGC NET qualifications."

        q.contains("cag") || q.contains("audit") || q.contains("role") || q.contains("work") || q.contains("job") ->
            "At the Office of the Comptroller & Auditor General of India (CAG), Kasak works as a Young Professional in Data Analytics. She builds automated KNIME ETL pipelines for data validation & anomaly detection, REST APIs connecting databases to AWS S3, and evaluates Vision Language Models (VLMs) on procurement datasets."

        q.contains("book") || q.contains("hello ai") || q.contains("eliva") || q.contains("amazon") ->
            "Kasak authored 'Hello AI: A Friendly Introduction to Machine Learning' (Eliva Press, ISBN: 9999331718). It covers core ML principles, regression landscapes, clustering, and neural networks, and is available on Amazon India."

        q.contains("mapmywork") || q.contains("campushire") || q.contains("project") || q.contains("emotion") ->
            "Kasak's key systems include:\n• MapMyWork: Geospatial workforce intelligence (Python, GeoPandas, GIS)\n• CampusHire Analytics: Automated candidate verification & SQL telemetry\n• CAG Audit Pipelines: KNIME, REST APIs, AWS S3\n• EmotionsMemoria: Live AI emotion memory capsule web app."

        q.contains("gate") || q.contains("net") || q.contains("ugc") || q.contains("94.5") || q.contains("education") || q.contains("score") ->
            "Academic Distinction:\n• B.Tech in AI & Data Science: 94.5% aggregate (2026, ADGITM / GGSIPU)\n• GATE 2026 Qualified in AI & Data Science\n• UGC NET Qualified in Computer Science & Applications\n• EPAM Scholar (2024–25)."

        q.contains("paper") || q.contains("research") || q.contains("journal") || q.contains("publication") ->
            "Kasak has published 3 peer-reviewed papers:\n1. 'Nutricaree: Bridging Nutrition Science and Digital Wellness' (IJEDR, Nov 2025)\n2. 'Data Science Solutions for Next Generation Cities' (IJPREMS, Nov 2024)\n3. 'Image to Pencil Recognition using ML & OpenCV' (NCBISF'24)."

        q.contains("contact") || q.contains("email") || q.contains("hire") || q.contains("reach") ->
            "You can reach Kasak directly at arorakasak2005@gmail.com or connect on LinkedIn (linkedin.com/in/kasak-batra) and GitHub (github.com/KASAKBATRA). Based in New Delhi, India."

        else ->
            "Kasak Batra is an AI & Data Science specialist (94.5% B.Tech) working in data analytics & remote audit at CAG. She is GATE 2026 & UGC NET qualified, author of 'Hello AI', and creator of MapMyWork & CampusHire. Ask me about her CAG pipelines, projects, publications, or contact info!"
    }
}

@Composable
fun FloatingAskKasakButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .clip(RoundedCornerShape(30.dp))
            .background(SurfaceDark.copy(alpha = 0.96f))
            .border(1.5.dp, AccentOrange.copy(alpha = 0.65f), RoundedCornerShape(30.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 11.dp)
            .testTag("btn_ask_kasak_assistant")
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(8.dp)
                    .clip(CircleShape)
                    .background(AccentOrange)
            )
            Text(
                text = "ASK KASAK",
                fontSize = 11.sp,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Bold,
                color = TextInk,
                letterSpacing = 1.sp
            )
            Icon(
                imageVector = Icons.Default.Forum,
                contentDescription = "Ask Kasak Assistant",
                tint = AccentOrange,
                modifier = Modifier.size(15.dp)
            )
        }
    }
}

@Composable
fun AskKasakAssistantDialog(
    onDismiss: () -> Unit
) {
    val messages = remember {
        mutableStateListOf(
            AssistantChatBubble(
                id = "welcome",
                isUser = false,
                text = "Hello! I am Kasak's portfolio assistant, grounded in her public sector audit work at CAG, published textbook 'Hello AI', research papers, and ML projects. What would you like to know?"
            )
        )
    }
    var inputText by remember { mutableStateOf("") }

    fun sendQuery(query: String) {
        val trimmed = query.trim()
        if (trimmed.isEmpty()) return
        messages.add(AssistantChatBubble(id = "u-${messages.size}", isUser = true, text = trimmed))
        messages.add(
            AssistantChatBubble(
                id = "a-${messages.size}",
                isUser = false,
                text = generateGroundedAnswer(trimmed)
            )
        )
        inputText = ""
    }

    Dialog(onDismissRequest = onDismiss) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(28.dp))
                .background(SurfaceDark)
                .border(1.5.dp, AccentOrange.copy(alpha = 0.45f), RoundedCornerShape(28.dp))
                .padding(18.dp)
        ) {
            // Header
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .size(9.dp)
                            .clip(CircleShape)
                            .background(AccentTeal)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Column {
                        Text(
                            text = "Ask Kasak · Assistant",
                            fontSize = 18.sp,
                            fontFamily = FontFamily.Serif,
                            color = TextInk
                        )
                        Text(
                            text = "GROUNDED IN CAG AUDIT & RESEARCH",
                            fontSize = 9.sp,
                            fontFamily = FontFamily.Monospace,
                            color = TextMuted
                        )
                    }
                }
                IconButton(onClick = onDismiss, modifier = Modifier.size(30.dp)) {
                    Icon(
                        imageVector = Icons.Default.Close,
                        contentDescription = "Close assistant",
                        tint = TextMuted
                    )
                }
            }

            Spacer(modifier = Modifier.height(10.dp))

            // Quick Prompt Chips
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                QUICK_PROMPTS.forEach { prompt ->
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(16.dp))
                            .background(SurfaceElevatedDark)
                            .border(1.dp, HairlineDark, RoundedCornerShape(16.dp))
                            .clickable { sendQuery(prompt) }
                            .padding(horizontal = 10.dp, vertical = 6.dp)
                    ) {
                        Text(
                            text = prompt,
                            fontSize = 10.sp,
                            fontFamily = FontFamily.Monospace,
                            color = TextInk
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            // Messages Thread
            LazyColumn(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(min = 200.dp, max = 310.dp)
                    .clip(RoundedCornerShape(18.dp))
                    .background(CanvasAlabaster)
                    .border(1.dp, HairlineDark, RoundedCornerShape(18.dp))
                    .padding(12.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                items(messages) { msg ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = if (msg.isUser) Arrangement.End else Arrangement.Start
                    ) {
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(16.dp))
                                .background(if (msg.isUser) AccentOrange else SurfaceDark)
                                .border(
                                    width = 1.dp,
                                    color = if (msg.isUser) AccentOrange else HairlineDark,
                                    shape = RoundedCornerShape(16.dp)
                                )
                                .padding(horizontal = 12.dp, vertical = 9.dp)
                        ) {
                            Text(
                                text = msg.text,
                                fontSize = 12.sp,
                                color = if (msg.isUser) Color.White else TextInk,
                                lineHeight = 17.sp
                            )
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            // Input Row
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                OutlinedTextField(
                    value = inputText,
                    onValueChange = { inputText = it },
                    placeholder = {
                        Text(
                            text = "Type hi, CAG, Hello AI, scores...",
                            fontSize = 12.sp,
                            color = TextMuted
                        )
                    },
                    singleLine = true,
                    modifier = Modifier.weight(1f),
                    shape = RoundedCornerShape(24.dp),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = AccentOrange,
                        unfocusedBorderColor = HairlineDark,
                        focusedTextColor = TextInk,
                        unfocusedTextColor = TextInk,
                        focusedContainerColor = CanvasAlabaster,
                        unfocusedContainerColor = CanvasAlabaster
                    )
                )

                IconButton(
                    onClick = { sendQuery(inputText) },
                    modifier = Modifier
                        .size(44.dp)
                        .clip(CircleShape)
                        .background(AccentOrange)
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.Send,
                        contentDescription = "Send",
                        tint = Color.White,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }
        }
    }
}
