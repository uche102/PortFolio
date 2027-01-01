#!/usr/bin/env python3
"""Generate a clean, honest one-page PDF CV from verified portfolio facts.

No external dependencies. Replace public/cv/nwakor-uche-cv.pdf with your own
CV at any time — the site serves that file directly from /cv/nwakor-uche-cv.pdf.
"""

from pathlib import Path

W, H = 595.28, 841.89  # A4 in points
MARGIN = 48
OUT = Path(__file__).resolve().parents[1] / "public" / "cv" / "nwakor-uche-cv.pdf"

INK = (0.07, 0.08, 0.09)
MUTED = (0.34, 0.35, 0.36)
ACCENT = (0.74, 0.48, 0.18)
RULE = (0.82, 0.82, 0.80)

FONTS = {
    "regular": "/F1",
    "bold": "/F2",
    "mono": "/F3",
}

# Approximate Helvetica character widths (points per 1pt font size) for wrapping.
AVG_WIDTH = {"regular": 0.52, "bold": 0.56, "mono": 0.60}


def escape(text: str) -> str:
    return text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def wrap(text: str, font: str, size: float, max_width: float) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    limit = max_width / (AVG_WIDTH[font] * size)
    for word in words:
        candidate = f"{current} {word}".strip()
        if len(candidate) <= limit or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


class PDF:
    def __init__(self) -> None:
        self.ops: list[str] = []

    def text(self, x: float, y: float, value: str, font: str = "regular", size: float = 10,
             color: tuple[float, float, float] = INK) -> None:
        r, g, b = color
        self.ops.append(
            f"BT /{FONTS[font].lstrip('/')} {size:.2f} Tf {r:.3f} {g:.3f} {b:.3f} rg "
            f"1 0 0 1 {x:.2f} {y:.2f} Tm ({escape(value)}) Tj ET"
        )

    def rule(self, y: float, color: tuple[float, float, float] = RULE, width: float = 0.7) -> None:
        r, g, b = color
        self.ops.append(
            f"{r:.3f} {g:.3f} {b:.3f} RG {width:.2f} w "
            f"{MARGIN:.2f} {y:.2f} m {W - MARGIN:.2f} {y:.2f} l S"
        )

    def paragraph(self, y: float, value: str, font: str = "regular", size: float = 9.5,
                  color: tuple[float, float, float] = MUTED, leading: float = 13.5,
                  max_width: float | None = None, x: float = MARGIN) -> float:
        width = max_width if max_width is not None else (W - 2 * MARGIN)
        for line in wrap(value, font, size, width):
            self.text(x, y, line, font, size, color)
            y -= leading
        return y

    def section(self, y: float, title: str) -> float:
        y -= 12
        self.rule(y)
        y -= 18
        self.text(MARGIN, y, title.upper(), "bold", 9, ACCENT)
        return y - 17

    def save(self, path: Path) -> None:
        content = "\n".join(self.ops).encode("cp1252")
        objects = [
            b"<< /Type /Catalog /Pages 2 0 R >>",
            b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
            b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %.2f %.2f] "
            b"/Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>"
            % (W, H),
            b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
            b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
            b"<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>",
            b"<< /Length %d >>\nstream\n" % len(content) + content + b"\nendstream",
        ]

        out = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
        offsets: list[int] = []
        for i, body in enumerate(objects, start=1):
            offsets.append(len(out))
            out.extend(f"{i} 0 obj\n".encode("ascii"))
            out.extend(body)
            out.extend(b"\nendobj\n")

        xref_at = len(out)
        out.extend(f"xref\n0 {len(objects) + 1}\n".encode("ascii"))
        out.extend(b"0000000000 65535 f \n")
        for offset in offsets:
            out.extend(f"{offset:010d} 00000 n \n".encode("ascii"))
        out.extend(
            f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref_at}\n%%EOF\n".encode("ascii")
        )
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(bytes(out))


def build() -> None:
    pdf = PDF()
    y = H - MARGIN - 8

    pdf.text(MARGIN, y, "NWAKOR UCHE", "bold", 27, INK)
    y -= 22
    pdf.text(MARGIN, y, "Full-Stack Software Developer  |  Blockchain & Web3 Specialist", "regular", 11, ACCENT)
    y -= 18
    pdf.rule(y, ACCENT, 1.2)
    y -= 18
    pdf.text(MARGIN, y, "nwakoruche192@gmail.com", "mono", 9, MUTED)
    pdf.text(330, y, "github.com/uche102", "mono", 9, MUTED)
    y -= 24

    y = pdf.paragraph(
        y,
        "I build scalable web applications and blockchain-powered solutions, combining full-stack "
        "engineering with decentralised technologies to solve real-world problems. Work spans typed "
        "frontend applications, Node/Express and Python services, PostgreSQL/Prisma data layers, and "
        "smart contracts on EVM, GenLayer and Stellar/Soroban.",
        size=9.5,
        leading=13.5,
    )

    y = pdf.section(y, "Technical Skills")
    skills = [
        ("Frontend", "React, Next.js, TypeScript, JavaScript, Tailwind CSS"),
        ("Backend", "Node.js, Express, Python, REST APIs, PostgreSQL, Prisma"),
        ("Blockchain & Web3", "Solidity, EVM development, GenLayer, Smart contracts, Wallet integration, Stellar / Soroban, Rust (contracts), X Layer"),
        ("Tools", "Git, GitHub, Vercel, Hardhat, Foundry, CMake"),
    ]
    for label, items in skills:
        pdf.text(MARGIN, y, label, "bold", 9, INK)
        y = pdf.paragraph(
            y, items, size=9, leading=12.5,
            max_width=W - MARGIN - (MARGIN + 128), x=MARGIN + 128,
        )
        y -= 2

    y = pdf.section(y, "Selected Public Projects")
    projects = [
        ("PowerCircle — Active planner (payments paused)",
         "Household electricity planning with appliance estimates, meter comparison and optional Stellar Testnet plan-anchoring; React, TypeScript, Express, PostgreSQL, Prisma.",
         "github.com/uche102/Powercircle  |  powercircle.vercel.app"),
        ("ComputeMesh — Studionet verifier deployed",
         "Deterministic C++20 TAP-02 circuit execution engine with SHA-256 commitments and a GenLayer verifier; React/Vite frontend.",
         "github.com/uche102/ComputeMesh"),
        ("NexusFi — Testnet prototype",
         "Solidity custody and accounting paired with bounded GenLayer decision records for a lending workflow; Hardhat, viem, React.",
         "github.com/uche102/NexusFi  |  nexus-fi-navy.vercel.app"),
        ("Insurance Evaluator — Deployment-preparation build",
         "Parametric crop insurance MVP with GenLayer claim evaluation and Solidity PolicyManager, ClaimsRegistry and PayoutVault contracts.",
         "github.com/uche102/insurance-evaluator"),
        ("Stellar Sentinel — Open-source, live dashboard",
         "Soroban observability platform with checkpointed Stellar Testnet event indexing into PostgreSQL and live network pulse metrics.",
         "github.com/uche102/stellar-sentinel  |  stellar-sentinel.vercel.app"),
        ("LockedIn — X Layer x Pump.fun Post-Quantum Season hackathon entry",
         "ML-DSA-65 creator seals verified by X Layer's native post-quantum precompile with timelocked ERC20 vaults; factual verdicts only.",
         "github.com/uche102/LockedIn"),
        ("PactFi — Testnet only, active development",
         "Open-source Soroban rotating savings protocol with Next.js App Router frontend and Stellar Wallets Kit.",
         "github.com/uche102/pactfi  |  pactfi-three.vercel.app"),
    ]
    for title, desc, url in projects:
        pdf.text(MARGIN, y, title, "bold", 9, INK)
        y -= 13
        y = pdf.paragraph(y, desc, size=8.8, leading=12)
        pdf.text(MARGIN, y, url, "mono", 7.8, ACCENT)
        y -= 17

    y -= 4
    pdf.rule(y)
    y -= 14
    y = pdf.paragraph(
        y,
        "Scope note: This CV lists only verifiable public work. It makes no claims of employment "
        "history, academic qualifications, awards or production financial deployments. Full "
        "architecture notes and status caveats are published at github.com/uche102/PortFolio.",
        size=8,
        leading=11.5,
    )

    pdf.save(OUT)
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
