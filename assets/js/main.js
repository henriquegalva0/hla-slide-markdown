(function () {
    'use strict';

    const SLIDE_WIDTH = 1280;
    const SLIDE_HEIGHT = 720;
    const MAX_IMAGE_W = 420;
    const MAX_IMAGE_H = 315;
    const GRID_IMAGE_W = 200;
    const GRID_IMAGE_H = 150;

    const COLORS = {
        title: '#1a5fb4',
        subtitle: '#3584e4',
        text: '#131e29',
        list: '#1e3a5f',
        greyWatermark: '#b8b8b8',
        greyIntro: '#999999',
        white: '#ffffff'
    };

    const editor = document.getElementById('markdown-editor');
    const slideStage = document.getElementById('slide-stage');
    const btnExportPdf = document.getElementById('btn-export-pdf');
    const btnExportPptx = document.getElementById('btn-export-pptx');
    const btnTemplate = document.getElementById('btn-template');
    const btnPrevSlide = document.getElementById('btn-prev-slide');
    const btnNextSlide = document.getElementById('btn-next-slide');
    const slideCounter = document.getElementById('slide-counter');
    const imageInput = document.getElementById('image-input');
    const imageListContainer = document.getElementById('image-list-container');
    const imageList = document.getElementById('image-list');
    const btnClearImages = document.getElementById('btn-clear-images');
    const statusMessage = document.getElementById('status-message');

    let currentSlide = 0;
    let slidesData = [];
    let renderTimer = null;

    const images = new Map();

    const TEMPLATE = [
        '# Título da Apresentação',
        '## Subtítulo da Apresentação',
        '',
        'Henrique Silva, Maria Santos, João Oliveira',
        'Projeto SlideMD — CEIA/HLAGyn',
        '',
        '---',
        '',
        '# Primeiro Slide de Conteúdo',
        '',
        '## O Problema',
        '',
        'A apresentação manual de slides consome muito tempo e **padronizar o visual** é difícil.',
        '',
        '- Dificuldade de manter consistência',
        '- Ferramentas pagas e complexas',
        '- Baixa reprodutibilidade',
        '',
        '1. Coletar requisitos',
        '2. Escrever conteúdo em markdown',
        '3. Exportar para PDF/PPTX',
        '',
        '---',
        '',
        '# Segundo Slide de Conteúdo',
        '',
        '## A Solução',
        '',
        '![diagrama](diagrama.png)',
        '',
        '__Texto em itálico__ explicando o fluxo de funcionamento da plataforma.',
        '',
        '- Markdown simples como entrada',
        '- Layout automático e padronizado',
        '',
        '---',
        '',
        '# Terceiro Slide de Conteúdo',
        '',
        '## Resultados',
        '',
        '![grafico1](grafico1.png)',
        '![grafico2](grafico2.png)',
        '',
        '**Tempo reduzido em 70%** comparado à edição manual.',
        '',
        '---',
        '',
        '# Conclusão',
        '',
        '## Próximos Passos',
        '',
        '- Ampliar a biblioteca de temas',
        '- Suporte a gráficos nativos',
        '- Integração com repositórios Git',
        ''
    ].join('\n');

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    function preprocessMarkdown(md) {
        let out = md.replace(/__(.+?)__/g, '*$1*');
        return out;
    }

    function parseInline(text) {
        let html = escapeHtml(text);
        html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
        return html;
    }

    function splitSlides(md) {
        const lines = md.split('\n');
        const slides = [];
        let current = [];

        for (let i = 0; i < lines.length; i++) {
            const trimmed = lines[i].trim();
            if (trimmed === '---') {
                slides.push(current);
                current = [];
            } else {
                current.push(lines[i]);
            }
        }
        slides.push(current);
        return slides.filter(s => s.join('').trim().length > 0);
    }

    function parseSlide(lines) {
        const slide = {
            title: null,
            subtitle: null,
            content: [],
            images: [],
            footer: null,
            type: 'normal'
        };

        let inList = false;
        let listOrdered = false;
        let listItems = [];

        function flushList() {
            if (listItems.length > 0) {
                slide.content.push({ type: 'list', ordered: listOrdered, items: listItems });
                listItems = [];
                inList = false;
            }
        }

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const trimmed = line.trim();

            if (trimmed === '') {
                flushList();
                continue;
            }

            if (trimmed.startsWith('# ') && !trimmed.startsWith('## ')) {
                flushList();
                slide.title = trimmed.substring(2).trim();
            } else if (trimmed.startsWith('## ')) {
                flushList();
                slide.subtitle = trimmed.substring(3).trim();
            } else if (/^!\[.*\]\((.+)\)$/.test(trimmed)) {
                flushList();
                const match = trimmed.match(/^!\[.*\]\((.+)\)$/);
                if (match) slide.images.push(match[1]);
            } else if (/^[-*]\s+/.test(trimmed)) {
                if (!inList || listOrdered) {
                    flushList();
                    inList = true;
                    listOrdered = false;
                }
                listItems.push(trimmed.replace(/^[-*]\s+/, ''));
            } else if (/^\d+\.\s+/.test(trimmed)) {
                if (!inList || !listOrdered) {
                    flushList();
                    inList = true;
                    listOrdered = true;
                }
                listItems.push(trimmed.replace(/^\d+\.\s+/, ''));
            } else {
                flushList();
                slide.content.push({ type: 'text', text: trimmed });
            }
        }
        flushList();
        return slide;
    }

    function buildSlidesData(md) {
        const processed = preprocessMarkdown(md);
        const rawSlides = splitSlides(processed);
        if (rawSlides.length === 0) return [];

        const parsed = rawSlides.map(parseSlide);

        if (parsed.length > 0) {
            parsed[0].type = 'intro';
            const introFooter = extractFooter(parsed[0]);
            if (introFooter) parsed[0].footer = introFooter;
        }

        const outro = {
            title: 'Obrigado!',
            subtitle: 'Alguma dúvida?',
            content: [],
            images: [],
            footer: parsed[0] && parsed[0].footer ? parsed[0].footer : null,
            type: 'outro'
        };
        parsed.push(outro);

        return parsed;
    }

    function extractFooter(slide) {
        const texts = slide.content.filter(c => c.type === 'text');
        if (texts.length === 0) return null;
        return texts.map(t => t.text).join(' — ');
    }

    function resolveImage(src) {
        if (images.has(src)) return images.get(src);
        if (/^https?:\/\//.test(src) || /^data:/.test(src)) return src;
        return null;
    }

    function renderSlideHTML(slide, index, total) {
        const wrapper = document.createElement('div');
        wrapper.className = 'slide-wrapper';
        wrapper.dataset.index = index;
        if (index === currentSlide) wrapper.classList.add('active');

        const slideEl = document.createElement('div');
        slideEl.className = 'slide ' + slide.type;

        const watermark = document.createElement('div');
        watermark.className = 'slide-watermark';
        watermark.textContent = 'CEIA - HLAGyn';
        slideEl.appendChild(watermark);

        const pageNum = document.createElement('div');
        pageNum.className = 'slide-page-number';
        pageNum.textContent = (index + 1) + ' / ' + total;
        slideEl.appendChild(pageNum);

        if (slide.type === 'intro' || slide.type === 'outro') {
            if (slide.title) {
                const titleEl = document.createElement('div');
                titleEl.className = 'slide-title';
                titleEl.innerHTML = parseInline(slide.title);
                slideEl.appendChild(titleEl);
            }
            if (slide.subtitle) {
                const subEl = document.createElement('div');
                subEl.className = 'slide-subtitle';
                subEl.innerHTML = parseInline(slide.subtitle);
                slideEl.appendChild(subEl);
            }
            if (slide.footer) {
                const footerEl = document.createElement('div');
                footerEl.className = 'slide-footer';
                footerEl.innerHTML = parseInline(slide.footer);
                slideEl.appendChild(footerEl);
            }
        } else {
            renderNormalSlide(slideEl, slide, index);
        }

        wrapper.appendChild(slideEl);
        return wrapper;
    }

    function renderNormalSlide(slideEl, slide, index) {
        if (slide.title) {
            const titleEl = document.createElement('div');
            titleEl.className = 'slide-title';
            titleEl.innerHTML = parseInline(slide.title);
            slideEl.appendChild(titleEl);
        }

        const body = document.createElement('div');
        body.className = 'slide-body';

        const contentCol = document.createElement('div');
        contentCol.className = 'slide-col';

        const contentInner = document.createElement('div');
        contentInner.className = 'slide-col-content';

        const imageOnLeft = index % 2 === 0;

        if (slide.subtitle) {
            const subEl = document.createElement('div');
            subEl.className = 'slide-subtitle';
            subEl.innerHTML = parseInline(slide.subtitle);
            contentInner.appendChild(subEl);
        }

        slide.content.forEach(item => {
            if (item.type === 'text') {
                const textEl = document.createElement('div');
                textEl.className = 'slide-text';
                textEl.innerHTML = parseInline(item.text);
                contentInner.appendChild(textEl);
            } else if (item.type === 'list') {
                const listEl = document.createElement('ul');
                listEl.className = 'slide-list' + (item.ordered ? ' ordered' : '');
                item.items.forEach(liText => {
                    const li = document.createElement('li');
                    li.innerHTML = parseInline(liText);
                    listEl.appendChild(li);
                });
                contentInner.appendChild(listEl);
            }
        });

        contentCol.appendChild(contentInner);

        const imageCol = document.createElement('div');
        imageCol.className = 'slide-col slide-col-images';

        if (slide.images.length > 0) {
            if (slide.images.length === 1) {
                const src = resolveImage(slide.images[0]);
                const polaroid = createPolaroid(src, slide.images[0], 'polaroid-single');
                imageCol.appendChild(polaroid);
            } else {
                const grid = document.createElement('div');
                grid.className = 'polaroid-grid';
                slide.images.forEach(imgSrc => {
                    const src = resolveImage(imgSrc);
                    const polaroid = createPolaroid(src, imgSrc, '');
                    grid.appendChild(polaroid);
                });
                imageCol.appendChild(grid);
            }
        }

        if (imageOnLeft) {
            if (slide.images.length > 0) body.appendChild(imageCol);
            if (slide.content.length > 0 || slide.subtitle) body.appendChild(contentCol);
        } else {
            if (slide.content.length > 0 || slide.subtitle) body.appendChild(contentCol);
            if (slide.images.length > 0) body.appendChild(imageCol);
        }

        if (slide.images.length === 0 && slide.content.length === 0 && !slide.subtitle) {
            contentCol.removeChild(contentInner);
            const placeholder = document.createElement('div');
            placeholder.className = 'slide-placeholder';
            placeholder.textContent = 'Slide vazio — adicione conteúdo no editor';
            contentCol.appendChild(placeholder);
            body.appendChild(contentCol);
        }

        slideEl.appendChild(body);
    }

    function createPolaroid(src, fallbackName, extraClass) {
        const polaroid = document.createElement('div');
        polaroid.className = 'polaroid ' + extraClass;

        if (src) {
            const img = document.createElement('img');
            img.src = src;
            img.alt = fallbackName;
            polaroid.appendChild(img);
        } else {
            const placeholder = document.createElement('div');
            placeholder.style.width = (extraClass === 'polaroid-single' ? MAX_IMAGE_W : GRID_IMAGE_W) + 'px';
            placeholder.style.height = (extraClass === 'polaroid-single' ? MAX_IMAGE_H : GRID_IMAGE_H) + 'px';
            placeholder.style.display = 'flex';
            placeholder.style.alignItems = 'center';
            placeholder.style.justifyContent = 'center';
            placeholder.style.fontSize = '12px';
            placeholder.style.color = '#999';
            placeholder.style.lineHeight = '1.3';
            placeholder.style.textAlign = 'center';
            placeholder.style.padding = '8px';
            placeholder.textContent = 'Imagem não encontrada:\n' + fallbackName;
            placeholder.style.whiteSpace = 'pre-wrap';
            polaroid.appendChild(placeholder);
        }
        return polaroid;
    }

    function scalePreview() {
        const container = document.querySelector('.preview-container');
        const availW = container.clientWidth - 48;
        const availH = container.clientHeight - 48;
        const scale = Math.min(availW / SLIDE_WIDTH, availH / SLIDE_HEIGHT, 1);
        slideStage.style.width = SLIDE_WIDTH + 'px';
        slideStage.style.height = SLIDE_HEIGHT + 'px';
        slideStage.style.transform = 'scale(' + scale + ')';
        slideStage.style.transformOrigin = 'top left';
    }

    function render() {
        const md = editor.value.trim();
        slideStage.innerHTML = '';

        if (md.length === 0) {
            slidesData = [];
            slideCounter.textContent = '0 / 0';
            btnPrevSlide.disabled = true;
            btnNextSlide.disabled = true;
            return;
        }

        slidesData = buildSlidesData(md);

        if (slidesData.length === 0) {
            slideCounter.textContent = '0 / 0';
            btnPrevSlide.disabled = true;
            btnNextSlide.disabled = true;
            return;
        }

        if (currentSlide >= slidesData.length) currentSlide = slidesData.length - 1;
        if (currentSlide < 0) currentSlide = 0;

        slidesData.forEach((slide, i) => {
            const html = renderSlideHTML(slide, i, slidesData.length);
            slideStage.appendChild(html);
        });

        slideCounter.textContent = (currentSlide + 1) + ' / ' + slidesData.length;
        btnPrevSlide.disabled = currentSlide === 0;
        btnNextSlide.disabled = currentSlide >= slidesData.length - 1;

        scalePreview();
    }

    function showSlide(index) {
        if (index < 0 || index >= slidesData.length) return;
        currentSlide = index;
        const wrappers = slideStage.querySelectorAll('.slide-wrapper');
        wrappers.forEach((w, i) => {
            w.classList.toggle('active', i === currentSlide);
        });
        slideCounter.textContent = (currentSlide + 1) + ' / ' + slidesData.length;
        btnPrevSlide.disabled = currentSlide === 0;
        btnNextSlide.disabled = currentSlide >= slidesData.length - 1;
    }

    function showStatus(msg, type) {
        statusMessage.textContent = msg;
        statusMessage.className = 'status-message ' + (type || '');
        statusMessage.classList.remove('hidden');
        setTimeout(() => statusMessage.classList.add('hidden'), 3000);
    }

    function addImageFiles(files) {
        let added = 0;
        Array.from(files).forEach(file => {
            if (!file.type.startsWith('image/')) return;
            const reader = new FileReader();
            reader.onload = function (e) {
                images.set(file.name, e.target.result);
                updateImageList();
                render();
            };
            reader.readAsDataURL(file);
            added++;
        });
        if (added > 0) {
            imageListContainer.classList.remove('hidden');
            showStatus(added + ' imagem(s) carregada(s)', 'success');
        }
    }

    function updateImageList() {
        imageList.innerHTML = '';
        if (images.size === 0) {
            imageListContainer.classList.add('hidden');
            return;
        }
        imageListContainer.classList.remove('hidden');
        images.forEach((dataUrl, name) => {
            const thumb = document.createElement('div');
            thumb.className = 'image-thumb';

            const img = document.createElement('img');
            img.src = dataUrl;
            img.alt = name;
            thumb.appendChild(img);

            const nameSpan = document.createElement('span');
            nameSpan.textContent = name;
            thumb.appendChild(nameSpan);

            const remove = document.createElement('span');
            remove.className = 'remove-img';
            remove.textContent = '\u00D7';
            remove.title = 'Remover imagem';
            remove.addEventListener('click', () => {
                images.delete(name);
                updateImageList();
                render();
            });
            thumb.appendChild(remove);

            imageList.appendChild(thumb);
        });
    }

    function waitForImages(container) {
        const imgs = container.querySelectorAll('img');
        if (imgs.length === 0) return Promise.resolve();
        return Promise.all(Array.from(imgs).map(img => {
            if (img.complete && img.naturalWidth > 0) return Promise.resolve();
            return new Promise(resolve => {
                img.onload = () => resolve();
                img.onerror = () => resolve();
            });
        }));
    }

    async function exportPdf() {
        if (slidesData.length === 0) {
            showStatus('Nada para exportar. Escreva markdown primeiro.', 'error');
            return;
        }
        btnExportPdf.disabled = true;
        showStatus('Gerando PDF...', '');

        const offscreen = document.createElement('div');
        offscreen.style.position = 'fixed';
        offscreen.style.left = '-99999px';
        offscreen.style.top = '0';
        offscreen.style.width = SLIDE_WIDTH + 'px';
        offscreen.style.height = SLIDE_HEIGHT + 'px';
        offscreen.style.overflow = 'hidden';
        document.body.appendChild(offscreen);

        try {
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'px',
                format: [SLIDE_WIDTH, SLIDE_HEIGHT]
            });

            for (let i = 0; i < slidesData.length; i++) {
                offscreen.innerHTML = '';
                const wrapper = renderSlideHTML(slidesData[i], i, slidesData.length);
                const slideEl = wrapper.querySelector('.slide');
                offscreen.appendChild(slideEl);

                await document.fonts.ready;
                await waitForImages(slideEl);

                const canvas = await html2canvas(slideEl, {
                    width: SLIDE_WIDTH,
                    height: SLIDE_HEIGHT,
                    scale: 2,
                    backgroundColor: '#ffffff',
                    useCORS: true,
                    logging: false
                });

                if (i > 0) pdf.addPage();
                const imgData = canvas.toDataURL('image/jpeg', 0.95);
                pdf.addImage(imgData, 'JPEG', 0, 0, SLIDE_WIDTH, SLIDE_HEIGHT);
            }

            pdf.save('slidemd-apresentacao.pdf');
            showStatus('PDF exportado com sucesso!', 'success');
        } catch (err) {
            console.error('PDF export error:', err);
            showStatus('Erro ao exportar PDF: ' + err.message, 'error');
        } finally {
            document.body.removeChild(offscreen);
            btnExportPdf.disabled = false;
        }
    }

    function ptToPx(pt) { return pt * (96 / 72); }
    function pxToIn(px) { return px / 96; }

    async function exportPptx() {
        if (slidesData.length === 0) {
            showStatus('Nada para exportar. Escreva markdown primeiro.', 'error');
            return;
        }
        btnExportPptx.disabled = true;
        showStatus('Gerando PPTX...', '');

        try {
            const pptx = new PptxGenJS();
            pptx.defineLayout({ name: 'SLIDEMD', width: 13.333, height: 7.5 });
            pptx.layout = 'SLIDEMD';

            const inW = 13.333;
            const inH = 7.5;
            const scaleIn = inW / (SLIDE_WIDTH / 96);

            slidesData.forEach((slide, index) => {
                const s = pptx.addSlide();
                s.background = { color: 'FFFFFF' };

                s.addText('CEIA - HLAGyn', {
                    x: 0.4, y: 0.25, w: 3, h: 0.3,
                    fontSize: 11, color: COLORS.greyWatermark, fontFace: 'Arial'
                });

                s.addText((index + 1) + ' / ' + slidesData.length, {
                    x: inW - 1.2, y: inH - 0.5, w: 0.8, h: 0.3,
                    fontSize: 11, color: COLORS.greyWatermark,
                    fontFace: 'Arial', align: 'right'
                });

                if (slide.type === 'intro' || slide.type === 'outro') {
                    if (slide.title) {
                        s.addText(stripInline(slide.title), {
                            x: 0.5, y: 2.5, w: inW - 1, h: 1,
                            fontSize: 40, color: COLORS.title, fontFace: 'Arial',
                            align: 'center', bold: true
                        });
                    }
                    if (slide.subtitle) {
                        s.addText(stripInline(slide.subtitle), {
                            x: 0.5, y: 3.6, w: inW - 1, h: 0.8,
                            fontSize: 28, color: COLORS.subtitle, fontFace: 'Arial',
                            align: 'center', bold: false
                        });
                    }
                    if (slide.footer) {
                        s.addText(stripInline(slide.footer), {
                            x: 0.5, y: inH - 1.2, w: inW - 1, h: 0.5,
                            fontSize: 16, color: COLORS.greyIntro, fontFace: 'Arial',
                            align: 'center'
                        });
                    }
                } else {
                    if (slide.title) {
                        s.addText(stripInline(slide.title), {
                            x: 0.5, y: 0.6, w: inW - 1, h: 0.7,
                            fontSize: 28, color: COLORS.title, fontFace: 'Arial',
                            bold: true, align: 'left', valign: 'top'
                        });
                    }

                    const marginX = 0.5;
                    const bodyTop = 1.4;
                    const bodyH = inH - bodyTop - 0.8;
                    const colW = (inW - marginX * 2 - 0.4) / 2;
                    const imageOnLeft = index % 2 === 0;

                    const textX = imageOnLeft ? marginX + colW + 0.4 : marginX;
                    const imgX = imageOnLeft ? marginX : marginX + colW + 0.4;

                    const textItems = [];
                    if (slide.subtitle) {
                        textItems.push({
                            text: stripInline(slide.subtitle),
                            options: { fontSize: 22, color: COLORS.subtitle, bold: true, bullet: false, breakLine: true }
                        });
                        textItems.push({ text: '', options: { breakLine: true, fontSize: 8 } });
                    }

                    slide.content.forEach(item => {
                        if (item.type === 'text') {
                            textItems.push({
                                text: stripInline(item.text),
                                options: { fontSize: 18, color: COLORS.text, breakLine: true }
                            });
                            textItems.push({ text: '', options: { breakLine: true, fontSize: 6 } });
                        } else if (item.type === 'list') {
                            item.items.forEach(liText => {
                                textItems.push({
                                    text: stripInline(liText),
                                    options: {
                                        fontSize: 18, color: COLORS.list,
                                        bullet: item.ordered ? { type: 'number' } : { code: '2022' },
                                        breakLine: true
                                    }
                                });
                            });
                            textItems.push({ text: '', options: { breakLine: true, fontSize: 6 } });
                        }
                    });

                    if (textItems.length > 0) {
                        s.addText(textItems, {
                            x: textX, y: bodyTop, w: colW, h: bodyH,
                            fontFace: 'Arial', align: 'left', valign: 'top', lineSpacingMultiple: 1.2
                        });
                    }

                    if (slide.images.length > 0) {
                        if (slide.images.length === 1) {
                            const src = resolveImage(slide.images[0]);
                            if (src) {
                                s.addImage({
                                    data: src, x: imgX, y: bodyTop + 0.3, w: colW - 0.3, h: 3.8,
                                    sizing: { type: 'contain', w: colW - 0.3, h: 3.8 }
                                });
                            }
                        } else {
                            const imgsPerRow = 2;
                            const cellW = (colW - 0.2) / imgsPerRow;
                            const cellH = 2.4;
                            slide.images.forEach((imgSrc, idx) => {
                                const src = resolveImage(imgSrc);
                                if (src) {
                                    const row = Math.floor(idx / imgsPerRow);
                                    const col = idx % imgsPerRow;
                                    s.addImage({
                                        data: src,
                                        x: imgX + col * cellW + 0.05,
                                        y: bodyTop + 0.2 + row * cellH,
                                        w: cellW - 0.1, h: cellH - 0.15,
                                        sizing: { type: 'contain', w: cellW - 0.1, h: cellH - 0.15 }
                                    });
                                }
                            });
                        }
                    }
                }
            });

            await pptx.writeFile({ fileName: 'slidemd-apresentacao.pptx' });
            showStatus('PPTX exportado com sucesso!', 'success');
        } catch (err) {
            console.error('PPTX export error:', err);
            showStatus('Erro ao exportar PPTX: ' + err.message, 'error');
        } finally {
            btnExportPptx.disabled = false;
        }
    }

    function stripInline(text) {
        return text
            .replace(/\*\*(.+?)\*\*/g, '$1')
            .replace(/\*(.+?)\*/g, '$1');
    }

    editor.addEventListener('input', () => {
        clearTimeout(renderTimer);
        renderTimer = setTimeout(render, 300);
    });

    btnPrevSlide.addEventListener('click', () => showSlide(currentSlide - 1));
    btnNextSlide.addEventListener('click', () => showSlide(currentSlide + 1));

    document.addEventListener('keydown', (e) => {
        if (e.target === editor) return;
        if (e.key === 'ArrowLeft') showSlide(currentSlide - 1);
        if (e.key === 'ArrowRight') showSlide(currentSlide + 1);
    });

    btnExportPdf.addEventListener('click', exportPdf);
    btnExportPptx.addEventListener('click', exportPptx);

    btnTemplate.addEventListener('click', () => {
        editor.value = TEMPLATE;
        currentSlide = 0;
        render();
    });

    imageInput.addEventListener('change', (e) => {
        addImageFiles(e.target.files);
        e.target.value = '';
    });

    btnClearImages.addEventListener('click', () => {
        images.clear();
        updateImageList();
        render();
    });

    window.addEventListener('resize', () => {
        clearTimeout(renderTimer);
        renderTimer = setTimeout(scalePreview, 100);
    });

    window.addEventListener('load', () => {
        editor.value = TEMPLATE;
        currentSlide = 0;
        render();
    });
})();
