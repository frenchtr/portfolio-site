#!/usr/bin/env python3
"""Build the one-page Travis French résumé PDF."""

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "travis-french-resume.pdf"

INK = HexColor("#14211d")
GREEN = HexColor("#2e4a3e")
MUTED = HexColor("#54645c")
LINE = HexColor("#b9c3be")
PALE = HexColor("#f1f5ee")

PAGE_W, PAGE_H = letter
MARGIN_X = 0.58 * inch
MARGIN_TOP = 0.46 * inch
MARGIN_BOTTOM = 0.4 * inch
WIDTH = PAGE_W - 2 * MARGIN_X

name_style = ParagraphStyle(
    "name", fontName="Times-Bold", fontSize=25, leading=26, textColor=INK, spaceAfter=2
)
role_style = ParagraphStyle(
    "role", fontName="Helvetica-Bold", fontSize=11, leading=13, textColor=GREEN
)
contact_style = ParagraphStyle(
    "contact", fontName="Helvetica", fontSize=8.2, leading=11.2, textColor=INK, alignment=2
)
summary_style = ParagraphStyle(
    "summary", fontName="Helvetica", fontSize=9.1, leading=11.7, textColor=INK, spaceAfter=6
)
highlight_style = ParagraphStyle(
    "highlight", fontName="Helvetica-Bold", fontSize=7.8, leading=10.2, textColor=GREEN, alignment=1
)
h2_style = ParagraphStyle(
    "h2", fontName="Helvetica-Bold", fontSize=8, leading=9.5, textColor=GREEN, spaceBefore=5
)
job_title_style = ParagraphStyle(
    "job_title", fontName="Helvetica-Bold", fontSize=9.9, leading=11.6, textColor=INK
)
job_date_style = ParagraphStyle(
    "job_date", fontName="Helvetica-Bold", fontSize=8.2, leading=10, textColor=MUTED, alignment=2
)
job_meta_style = ParagraphStyle(
    "job_meta", fontName="Helvetica-Oblique", fontSize=8.2, leading=10.2, textColor=MUTED,
    spaceBefore=1, spaceAfter=2.5, leftIndent=1
)
bullet_style = ParagraphStyle(
    "bullet", fontName="Helvetica", fontSize=8.8, leading=11.25, textColor=INK,
    leftIndent=10, bulletIndent=0, bulletFontName="Helvetica", bulletFontSize=8.8,
    bulletColor=GREEN, spaceAfter=1.2
)
small_style = ParagraphStyle(
    "small", fontName="Helvetica", fontSize=8.5, leading=11.0, textColor=INK, spaceAfter=2
)
skill_style = ParagraphStyle(
    "skill", fontName="Helvetica", fontSize=8.25, leading=10.8, textColor=INK, spaceAfter=3.5
)
footer_style = ParagraphStyle(
    "footer", fontName="Helvetica", fontSize=7.4, leading=9, textColor=MUTED, alignment=1
)


def rule(width=WIDTH, before=1.5, after=4.0):
    return HRFlowable(width=width, thickness=0.7, color=LINE, spaceBefore=before, spaceAfter=after)


def section(title, width=WIDTH):
    return [Paragraph(title, h2_style), rule(width=width)]


def bullets(items):
    return [Paragraph(item, bullet_style, bulletText="•") for item in items]


def job(title, company, date, meta, items):
    head = Table(
        [
            [
                Paragraph(f"{title} <font color='#2e4a3e'>· {company}</font>", job_title_style),
                Paragraph(date, job_date_style),
            ]
        ],
        colWidths=[WIDTH - 1.35 * inch, 1.35 * inch],
    )
    head.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
            ]
        )
    )
    return KeepTogether([head, Paragraph(meta, job_meta_style), *bullets(items), Spacer(1, 5.5)])


story = []

# Header
header = Table(
    [
        [
            [Paragraph("Travis French", name_style), Paragraph("Technical Producer", role_style)],
            Paragraph(
                "Redmond, WA<br/>hire.travis.french@gmail.com<br/>"
                "linkedin.com/in/frenchtr · travisrfrench.dev",
                contact_style,
            ),
        ]
    ],
    colWidths=[3.7 * inch, WIDTH - 3.7 * inch],
)
header.setStyle(
    TableStyle(
        [
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
        ]
    )
)
story.append(header)
story.append(rule(before=0, after=6))

story.append(
    Paragraph(
        "<b>Technical Producer and certified Scrum Master</b> with a shipped Steam demo "
        "(1,200+ downloads) and more than 10 years of technical problem-solving experience. "
        "I lead cross-functional teams of 3–15, set up production processes, build automation "
        "pipelines, and help teams decide what to ship. Before games, I spent more than 10 years "
        "in IT and network administration, including the U.S. Navy and General Dynamics "
        "Information Technology.",
        summary_style,
    )
)

highlights = Table(
    [
        [
            Paragraph(
                "Steam demo shipped: 1,200+ downloads &nbsp;·&nbsp; Every milestone on time "
                "(RAPID DESCENT) &nbsp;·&nbsp; Weekly build: 30 min to 5 min &nbsp;·&nbsp; "
                "Teams up to 15 &nbsp;·&nbsp; PSM I certified",
                highlight_style,
            )
        ]
    ],
    colWidths=[WIDTH],
)
highlights.setStyle(
    TableStyle(
        [
            ("BACKGROUND", (0, 0), (-1, -1), PALE),
            ("BOX", (0, 0), (-1, -1), 0.5, HexColor("#c9d2cd")),
            ("LEFTPADDING", (0, 0), (-1, -1), 7),
            ("RIGHTPADDING", (0, 0), (-1, -1), 7),
            ("TOPPADDING", (0, 0), (-1, -1), 5),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
        ]
    )
)
story.append(highlights)

story += section("GAME EXPERIENCE")

story.append(
    job(
        "Senior Technical Designer",
        "Juice Cube · Super Duper Siege",
        "May–Sep 2026",
        "7-person team, 4 disciplines · Indie project · Unity · Windows and Mac",
        [
            "Shipped demo on Steam in September 2026; 1,200+ downloads. Full release planned for Q1 2027.",
            "Owned release strategy and automation pipelines for Steam on Windows and Mac, supporting development, test, and production environments.",
            "Owned Unity Analytics strategy, integration, data management, and reporting, plus the team’s Unity Cloud Services.",
            "Implemented player-facing gameplay features, triaged and fixed bugs, and supported content development.",
            "Built tools for design, engineering, and art to visualize work and iterate faster. Coached teammates on production, coding, and architecture practices.",
        ],
    )
)

story.append(
    job(
        "Technical Producer",
        "Running Rampant",
        "Sep 2026–Present",
        "8-person team, 2 disciplines · Academic live-services project · Unity",
        [
            "Ran production for an 8-person live-services team from planning through development. Translated ambiguous goals into actionable plans.",
            "Managed dependencies, risks, and blockers. Coordinated design, engineering, and production discussions to keep the team in rhythm.",
            "Helped the team choose telemetry over sloped terrain, which produced a release candidate and a clear tradeoff to discuss in interviews.",
            "<b>Status:</b> Development is complete and the project is treated as released for development purposes. The public release is on hold because of blockers from Google. Not yet public.",
        ],
    )
)

story.append(
    job(
        "Technical Designer",
        "Horse Riding Classic",
        "Feb 2026",
        "7-person team · Indie project · Unity · Windows",
        [
            "Shipped title on Steam; 2,000+ copies sold and 98% positive reviews (December 2026).",
            "Developed player-facing gameplay features and supported content development.",
        ],
    )
)

story.append(
    job(
        "Technical Producer",
        "RAPID DESCENT",
        "Sep 2025–Apr 2026",
        "15-person team, 4 disciplines · Academic project · Unity · Perforce",
        [
            "Led full-lifecycle development for a 15-person team. Set sprint goals and roadmaps, and delivered every milestone on time.",
            "Wrote and maintained a Unity build script that cut weekly builds from about 30 minutes to about 5. It also collected art for portfolios, Jira cards, build notes, and dev logs.",
            "Configured custom Jira workflows and Definition of Done standards across engineering, art, and design. Reported weekly to stakeholders.",
            "Implemented late-game narrative sequences and built supporting audio tools.",
            "Facilitated scope negotiations and bi-weekly retrospectives. Delegated ownership to feature leads and coached junior teammates.",
        ],
    )
)

story += section("PRIOR EXPERIENCE")
story.append(
    Paragraph(
        "<b>IT and network administration · U.S. Navy</b> and <b>General Dynamics Information "
        "Technology</b> — more than 10 years in technical operations, including building tools, "
        "untangling processes, and solving operational problems in large organizations.",
        ParagraphStyle("prior", parent=summary_style, fontSize=8.7, leading=11.2, spaceAfter=0),
    )
)

# Two-column skills + education
left = []
left += section("SKILLS", width=WIDTH * 0.585 - 12)
left.append(
    Paragraph(
        "<b>Production:</b> Agile/Scrum, Kanban, sprint planning, backlog grooming, scope and risk "
        "management, stakeholder communication, rolling-wave planning, MoSCoW, story mapping, Five Whys.",
        skill_style,
    )
)
left.append(
    Paragraph(
        "<b>Tools and pipelines:</b> Unity, C#, Unreal Engine, Jira, Confluence, Azure DevOps, "
        "Trello, Miro, Git, GitHub Actions, Perforce, PowerShell, Steamworks, Unity Cloud, Butler.",
        skill_style,
    )
)

right = []
right += section("EDUCATION AND CERTIFICATION", width=WIDTH * 0.415 - 12)
right.append(
    Paragraph(
        "<b>B.A. in Game Design</b> · DigiPen Institute of Technology<br/>Expected graduation: December 2027",
        small_style,
    )
)
right.append(
    Paragraph(
        "<b>Professional Scrum Master I (PSM I)</b> · Scrum.org · 2021",
        small_style,
    )
)

two_col = Table([[left, right]], colWidths=[WIDTH * 0.585, WIDTH * 0.415])
two_col.setStyle(
    TableStyle(
        [
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (0, 0), 18),
            ("RIGHTPADDING", (1, 0), (1, 0), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ]
    )
)
story.append(Spacer(1, 3))
story.append(two_col)

story.append(Spacer(1, 7))
story.append(rule(before=0, after=3))
story.append(
    Paragraph(
        "Travis French · hire.travis.french@gmail.com · linkedin.com/in/frenchtr · "
        "travisrfrench.dev · Updated December 2026",
        footer_style,
    )
)


doc = SimpleDocTemplate(
    str(OUT),
    pagesize=letter,
    leftMargin=MARGIN_X,
    rightMargin=MARGIN_X,
    topMargin=MARGIN_TOP,
    bottomMargin=MARGIN_BOTTOM,
    title="Travis French — Résumé",
    author="Travis French",
    subject="Technical Producer résumé",
)

doc.build(story)
print(f"Wrote {OUT}")
