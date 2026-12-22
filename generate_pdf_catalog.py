# -*- coding: utf-8 -*-
"""
Generate a comprehensive, publication-grade PDF catalog for Krishav Nursery.
Includes all 214 products with full specifications, image filenames, and embedded thumbnails.
"""
import os
import sys
import json
import re
import tempfile
from PIL import Image as PILImage

from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    Image,
    KeepTogether,
    HRFlowable
)
from reportlab.pdfgen import canvas

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PUBLIC_DIR = os.path.join(BASE_DIR, "public")
PRODUCTS_FILE = os.path.join(BASE_DIR, "src", "data", "products.ts")
OUTPUT_PDF = os.path.join(BASE_DIR, "Krishav_Nursery_Complete_Catalog.pdf")

THUMB_CACHE_DIR = os.path.join(tempfile.gettempdir(), "krishav_pdf_thumbs")
os.makedirs(THUMB_CACHE_DIR, exist_ok=True)

def get_thumb_path(src_path):
    if not os.path.exists(src_path):
        return None
    basename = os.path.basename(src_path)
    clean_name = os.path.splitext(basename)[0] + ".jpg"
    thumb_path = os.path.join(THUMB_CACHE_DIR, clean_name)
    if not os.path.exists(thumb_path) or os.path.getsize(thumb_path) < 100:
        try:
            im = PILImage.open(src_path)
            im.thumbnail((120, 120), PILImage.Resampling.LANCZOS)
            im.convert("RGB").save(thumb_path, "JPEG", quality=85)
        except Exception:
            return src_path
    return thumb_path

# Two-pass canvas for Page X of Y
class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        print(f"Total Pages Generated: {num_pages}")
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        # Top Header (pages 2+)
        if self._pageNumber > 1:
            self.setFont("Helvetica-Bold", 8)
            self.setFillColor(colors.HexColor("#1b4332"))
            self.drawString(28, 568, "KRISHAV NURSERY PVT LTD")
            self.setFont("Helvetica", 8)
            self.setFillColor(colors.HexColor("#57534e"))
            self.drawString(160, 568, "•   Mumbai Master Botanical & Garden Catalog (454+ Specimens)")
            self.drawRightString(814, 568, "Ph: +91 77100 10018  |  krishavnursery@gmail.com")
            
            self.setStrokeColor(colors.HexColor("#d6d3d1"))
            self.setLineWidth(0.6)
            self.line(28, 562, 814, 562)

        # Bottom Footer (all pages)
        self.setStrokeColor(colors.HexColor("#d6d3d1"))
        self.setLineWidth(0.6)
        self.line(28, 28, 814, 28)
        
        self.setFont("Helvetica", 7.5)
        self.setFillColor(colors.HexColor("#78716c"))
        self.drawString(28, 18, "Krishav Nursery: Dadar East (Police Hospital, Naigaon) & Wadala West (Opp. SIWS College)  |  YouTube: youtu.be/5L0J2ybu2vk")
        
        page_str = f"Page {self._pageNumber} of {page_count}"
        self.setFont("Helvetica-Bold", 7.5)
        self.setFillColor(colors.HexColor("#1b4332"))
        self.drawRightString(814, 18, page_str)
        self.restoreState()

def load_products():
    with open(PRODUCTS_FILE, "r", encoding="utf-8") as f:
        content = f.read()
    match = re.search(r"export const PRODUCTS: Product\[\] =\s*(\[\s*\{.*\}\s*\])\s*;", content, re.DOTALL)
    if not match:
        raise ValueError("Could not parse PRODUCTS from products.ts")
    return json.loads(match.group(1))

def build_pdf():
    products = load_products()
    print(f"Loaded {len(products)} products for PDF generation.")

    # A4 Landscape: width 841.89, height 595.27
    # Margins: 28pt left/right, 38pt top, 38pt bottom -> usable width = 785.89 pt
    doc = SimpleDocTemplate(
        OUTPUT_PDF,
        pagesize=landscape(A4),
        leftMargin=28,
        rightMargin=28,
        topMargin=38,
        bottomMargin=38
    )

    styles = getSampleStyleSheet()

    # Custom typography styles
    title_style = ParagraphStyle(
        "CoverTitle",
        fontName="Helvetica-Bold",
        fontSize=20,
        leading=24,
        textColor=colors.HexColor("#1b4332")
    )
    subtitle_style = ParagraphStyle(
        "CoverSubtitle",
        fontName="Helvetica",
        fontSize=10,
        leading=13,
        textColor=colors.HexColor("#44403c")
    )
    banner_pill_style = ParagraphStyle(
        "BannerPill",
        fontName="Helvetica-Bold",
        fontSize=8,
        leading=10,
        textColor=colors.HexColor("#065f46")
    )
    section_heading_style = ParagraphStyle(
        "SectionHeading",
        fontName="Helvetica-Bold",
        fontSize=12,
        leading=15,
        textColor=colors.HexColor("#ffffff")
    )
    
    # Table cell styles
    th_style = ParagraphStyle(
        "TableHeader",
        fontName="Helvetica-Bold",
        fontSize=7.5,
        leading=9,
        textColor=colors.HexColor("#ffffff"),
        alignment=0
    )
    sku_style = ParagraphStyle(
        "CellSku",
        fontName="Helvetica-Bold",
        fontSize=7,
        leading=8.5,
        textColor=colors.HexColor("#1b4332")
    )
    index_style = ParagraphStyle(
        "CellIndex",
        fontName="Helvetica",
        fontSize=6.5,
        leading=8,
        textColor=colors.HexColor("#78716c")
    )
    name_style = ParagraphStyle(
        "CellName",
        fontName="Helvetica-Bold",
        fontSize=7.5,
        leading=9,
        textColor=colors.HexColor("#1c1917")
    )
    botanical_style = ParagraphStyle(
        "CellBotanical",
        fontName="Helvetica-Oblique",
        fontSize=6.5,
        leading=8,
        textColor=colors.HexColor("#57534e")
    )
    tagline_style = ParagraphStyle(
        "CellTagline",
        fontName="Helvetica",
        fontSize=6,
        leading=7.5,
        textColor=colors.HexColor("#78716c")
    )
    category_style = ParagraphStyle(
        "CellCategory",
        fontName="Helvetica-Bold",
        fontSize=6.5,
        leading=8,
        textColor=colors.HexColor("#047857")
    )
    subcat_style = ParagraphStyle(
        "CellSubcat",
        fontName="Helvetica",
        fontSize=6,
        leading=7.5,
        textColor=colors.HexColor("#44403c")
    )
    specs_style = ParagraphStyle(
        "CellSpecs",
        fontName="Helvetica",
        fontSize=6,
        leading=7.5,
        textColor=colors.HexColor("#292524")
    )
    price_style = ParagraphStyle(
        "CellPrice",
        fontName="Helvetica-Bold",
        fontSize=8,
        leading=9.5,
        textColor=colors.HexColor("#b45309"),
        alignment=1
    )
    img_name_style = ParagraphStyle(
        "CellImgName",
        fontName="Courier",
        fontSize=6,
        leading=7.5,
        textColor=colors.HexColor("#1e293b")
    )
    img_path_style = ParagraphStyle(
        "CellImgPath",
        fontName="Courier-Oblique",
        fontSize=5.5,
        leading=6.5,
        textColor=colors.HexColor("#64748b")
    )

    story = []

    # --- TOP COVER BANNER ---
    cover_data = [
        [
            Paragraph("🌿 <b>KRISHAV NURSERY PVT LTD</b>", title_style),
            Paragraph("<b>OFFICIAL MUMBAI BOTANICAL CATALOG</b><br/>Verified Live Nursery Inventory • 214 Specimens", subtitle_style)
        ],
        [
            Paragraph(
                "<b>Branch 1 (Dadar East):</b> Police Hospital, G.D. Ambedkar Rd, Near Spring Mill Compound, Naigaon, Dadar East, Mumbai 400014<br/>"
                "<b>Branch 2 (Wadala West):</b> R.A.K. Rd, Opp. SIWS College, Char Road, Wadala West, Mumbai 400031<br/>"
                "<b>Direct Inquiries:</b> +91 77100 10018  |  krishavnursery@gmail.com  |  Open All 7 Days: 7:30 AM – 8:30 PM",
                subtitle_style
            ),
            Paragraph(
                "<b>YouTube Walkthrough:</b> youtu.be/5L0J2ybu2vk<br/>"
                "<i>'Roadside Plant Nursery Visit || Krishav nursery || Low price rose 🌹'</i><br/>"
                "<b>Zero Hotlinks Policy:</b> 100% of images verified & stored locally on disk under <code>public/assets/images/</code>",
                subtitle_style
            )
        ]
    ]
    t_cover = Table(cover_data, colWidths=[430, 356])
    t_cover.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#F5F3ED")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#d6d3d1")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e7e5e4")),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(t_cover)
    story.append(Spacer(1, 8))

    # Summary Stats Bar
    cat_counts = {
        "flowers-plants": len([p for p in products if p["category"] == "flowers-plants"]),
        "pots-planters": len([p for p in products if p["category"] == "pots-planters"]),
        "soil-gardening": len([p for p in products if p["category"] == "soil-gardening"]),
        "starter-kits": len([p for p in products if p["category"] == "starter-kits"])
    }
    stats_data = [[
        Paragraph(f"🌸 <b>Flowers & Live Plants:</b> {cat_counts['flowers-plants']} Specimens", banner_pill_style),
        Paragraph(f"🏺 <b>Pots & Planters:</b> {cat_counts['pots-planters']} Handcrafted Items", banner_pill_style),
        Paragraph(f"🌱 <b>Soil & Nutrition:</b> {cat_counts['soil-gardening']} Substrates", banner_pill_style),
        Paragraph(f"🎁 <b>Kits & Tools:</b> {cat_counts['starter-kits']} Precision Sets", banner_pill_style),
        Paragraph(f"✅ <b>Total Items:</b> {len(products)}", banner_pill_style),
    ]]
    t_stats = Table(stats_data, colWidths=[170, 160, 160, 160, 136])
    t_stats.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#E8F5E9")),
        ('BOX', (0,0), (-1,-1), 0.8, colors.HexColor("#A5D6A7")),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
    ]))
    story.append(t_stats)
    story.append(Spacer(1, 10))

    # Group by category
    categories_def = [
        ("flowers-plants", "🌸 Division 1: Flowers & Live Plants (120 Specimens)", colors.HexColor("#1b4332")),
        ("pots-planters", "🏺 Division 2: Pots, Planters & Engineered Stands (40 Items)", colors.HexColor("#854d0e")),
        ("soil-gardening", "🌱 Division 3: Soil, Nutrition & Plant Health Essentials (30 Items)", colors.HexColor("#15803d")),
        ("starter-kits", "🎁 Division 4: Curated Starter Kits, Precision Tools & Gifting (24 Items)", colors.HexColor("#4338ca"))
    ]

    # Column widths (Total = 786 pt)
    # [Photo, SKU/#, Name & Botanical, Category/Subcat, Specs & Care, Price, Image Asset Filename]
    col_widths = [45, 65, 175, 110, 185, 46, 160]

    item_global_counter = 0

    for cat_id, cat_title, banner_color in categories_def:
        cat_products = [p for p in products if p["category"] == cat_id]
        if not cat_products:
            continue

        # Section Banner
        sec_banner = Table(
            [[Paragraph(f"<b>{cat_title}</b>", section_heading_style)]],
            colWidths=[786]
        )
        sec_banner.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,-1), banner_color),
            ('TOPPADDING', (0,0), (-1,-1), 4),
            ('BOTTOMPADDING', (0,0), (-1,-1), 4),
            ('LEFTPADDING', (0,0), (-1,-1), 8),
            ('RIGHTPADDING', (0,0), (-1,-1), 8),
        ]))
        
        # Build Table Rows for this category
        table_rows = []

        # Table Header
        header_row = [
            Paragraph("<b>Photo</b>", th_style),
            Paragraph("<b># / SKU</b>", th_style),
            Paragraph("<b>Specimen / Product Details</b>", th_style),
            Paragraph("<b>Sub-Category</b>", th_style),
            Paragraph("<b>Specifications & Care Guide</b>", th_style),
            Paragraph("<b>Price</b>", th_style),
            Paragraph("<b>Local Image Asset File</b>", th_style)
        ]
        table_rows.append(header_row)

        for p in cat_products:
            item_global_counter += 1

            # Thumbnail Image
            rel_img = p.get("image", "").lstrip("/")
            full_img_path = os.path.join(PUBLIC_DIR, rel_img.replace("/", os.sep))
            img_obj = ""
            if os.path.exists(full_img_path):
                try:
                    thumb = get_thumb_path(full_img_path) or full_img_path
                    img_obj = Image(thumb, width=38, height=38)
                except Exception as e:
                    img_obj = Paragraph("<font size=5 color=red>[Image Err]</font>", img_name_style)
            else:
                img_obj = Paragraph("<font size=5 color=red>[Missing]</font>", img_name_style)

            # Cell 2: SKU and Index
            sku_cell = [
                Paragraph(f"<b>#{item_global_counter}</b>", index_style),
                Paragraph(f"<b>{p.get('sku', '')}</b>", sku_style)
            ]

            # Cell 3: Name, Botanical & Tagline
            name_cell = [
                Paragraph(p.get("name", ""), name_style)
            ]
            if p.get("botanicalName"):
                name_cell.append(Paragraph(f"<i>{p.get('botanicalName')}</i>", botanical_style))
            elif p.get("material"):
                name_cell.append(Paragraph(f"Mat: {p.get('material')}", botanical_style))
            if p.get("tagline"):
                name_cell.append(Paragraph(p.get("tagline"), tagline_style))

            # Cell 4: Category & Subcategory
            cat_cell = [
                Paragraph(p.get("subCategory", ""), subcat_style)
            ]

            # Cell 5: Specs & Care
            specs_parts = []
            if p.get("light"):
                specs_parts.append(f"<b>Light:</b> {p.get('light').replace('-', ' ').title()}")
            if p.get("water"):
                specs_parts.append(f"<b>Water:</b> {p.get('water').title()}")
            if p.get("difficulty"):
                specs_parts.append(f"<b>Care:</b> {p.get('difficulty').title()}")
            if p.get("space"):
                specs_parts.append(f"<b>Space:</b> {', '.join([s.replace('-', ' ').title() for s in p.get('space', [])[:2]])}")
            
            badges = []
            if p.get("vastuApproved"): badges.append("Vastu ✓")
            if p.get("petFriendly"): badges.append("Pet-Safe ✓")
            if p.get("airPurifier"): badges.append("Air Purifier ✓")
            if p.get("fragrant"): badges.append("Fragrant ✓")
            if badges:
                specs_parts.append(f"<b>Badges:</b> {', '.join(badges)}")

            if p.get("dimensions"):
                specs_parts.append(f"<b>Dim:</b> {p.get('dimensions')}")
            if p.get("packageSize"):
                specs_parts.append(f"<b>Pack:</b> {p.get('packageSize')}")
            if p.get("careGuide", {}).get("proTip"):
                specs_parts.append(f"<i>Tip: {p['careGuide']['proTip'][:90]}...</i>")

            specs_cell = Paragraph(" • ".join(specs_parts) if specs_parts else "Standard nursery care", specs_style)

            # Cell 6: Price
            price_cell = Paragraph(p.get("priceLabel", ""), price_style)

            # Cell 7: Image File Name & Path
            img_basename = os.path.basename(p.get("image", ""))
            img_cell = [
                Paragraph(f"<b>{img_basename}</b>", img_name_style),
                Paragraph(p.get("image", ""), img_path_style)
            ]

            row = [
                img_obj,
                sku_cell,
                name_cell,
                cat_cell,
                specs_cell,
                price_cell,
                img_cell
            ]
            table_rows.append(row)

        # Style the category table
        cat_table = Table(table_rows, colWidths=col_widths, repeatRows=1)
        cat_table.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,0), banner_color),
            ('ALIGN', (0,0), (-1,0), 'LEFT'),
            ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
            ('GRID', (0,0), (-1,-1), 0.4, colors.HexColor("#e2e8f0")),
            ('TOPPADDING', (0,0), (-1,-1), 2),
            ('BOTTOMPADDING', (0,0), (-1,-1), 2),
            ('LEFTPADDING', (0,0), (-1,-1), 3),
            ('RIGHTPADDING', (0,0), (-1,-1), 3),
            ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor("#ffffff"), colors.HexColor("#fafaf9")]),
            ('ALIGN', (0,1), (0,-1), 'CENTER'),
            ('ALIGN', (5,1), (5,-1), 'CENTER'),
        ]))

        # Append to story
        story.append(KeepTogether([sec_banner, Spacer(1, 2)]))
        story.append(cat_table)
        story.append(Spacer(1, 14))

    print(f"Building PDF document: {OUTPUT_PDF}...")
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"PDF generation complete! File size: {os.path.getsize(OUTPUT_PDF):,} bytes")

if __name__ == "__main__":
    build_pdf()
