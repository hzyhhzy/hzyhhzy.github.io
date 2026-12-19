// 词条文本用的轻量标记：$…$ 行内公式、$$…$$ 独立公式、**粗体**、[文字](链接)、
// 以 "- " 开头的列表、以 "|" 开头的表格、以 "## " 开头的小标题。段落之间空一行。
(function () {
    'use strict';

    var macros = {
        '\\PTO': '\\operatorname{PTO}',
        '\\BB': '\\operatorname{BB}',
        '\\TREE': '\\operatorname{TREE}',
        '\\SCG': '\\operatorname{SCG}',
        '\\CA': '\\text{-}\\mathrm{CA}_0',
        '\\up': '\\uparrow'
    };

    function esc(s) {
        return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function tex(src, display) {
        try {
            return window.katex.renderToString(src, {
                displayMode: display, throwOnError: false, strict: 'ignore', macros: macros
            });
        } catch (error) {
            return '<code>' + esc(src) + '</code>';
        }
    }

    function inline(src) {
        var slots = [];
        var text = String(src).replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, function (match, display, plain) {
            slots.push(tex(display || plain, Boolean(display)));
            return '\u0001' + (slots.length - 1) + '\u0002';
        });
        text = esc(text)
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (match, label, url) {
                if (url.charAt(0) === '#') {
                    return '<a href="' + url + '" data-goto="' + url.slice(1) + '">' + label + '</a>';
                }
                return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
            });
        return text.replace(/\u0001(\d+)\u0002/g, function (match, index) { return slots[Number(index)]; });
    }

    function table(lines) {
        var rows = lines
            .filter(function (line) { return !/^\|\s*-/.test(line); })
            .map(function (line) {
                // 公式里可能有竖线，先把公式藏起来再切分单元格。
                var hidden = [];
                var safe = line.replace(/\$[^$\n]+?\$/g, function (match) {
                    hidden.push(match);
                    return '\u0003' + (hidden.length - 1) + '\u0004';
                });
                return safe.replace(/^\||\|$/g, '').split('|').map(function (cell) {
                    return inline(cell.trim().replace(/\u0003(\d+)\u0004/g, function (m, i) { return hidden[Number(i)]; }));
                });
            });
        var head = rows.shift();
        return '<div class="table-wrap"><table><thead><tr>' +
            head.map(function (cell) { return '<th>' + cell + '</th>'; }).join('') +
            '</tr></thead><tbody>' +
            rows.map(function (row) {
                return '<tr>' + row.map(function (cell) { return '<td>' + cell + '</td>'; }).join('') + '</tr>';
            }).join('') +
            '</tbody></table></div>';
    }

    function block(src) {
        return String(src || '').trim().split(/\n\s*\n/).map(function (part) {
            var chunk = part.trim();
            var lines = chunk.split('\n').map(function (line) { return line.trim(); });
            if (!chunk) { return ''; }
            if (/^\$\$[\s\S]+\$\$$/.test(chunk)) { return '<div class="math">' + inline(chunk) + '</div>'; }
            if (lines.every(function (line) { return /^- /.test(line); })) {
                return '<ul>' + lines.map(function (line) { return '<li>' + inline(line.slice(2)) + '</li>'; }).join('') + '</ul>';
            }
            if (lines.every(function (line) { return line.charAt(0) === '|'; })) { return table(lines); }
            if (/^## /.test(chunk)) { return '<h3>' + inline(chunk.slice(3)) + '</h3>'; }
            return '<p>' + inline(lines.join('')) + '</p>';
        }).join('');
    }

    // 给搜索和悬停提示用的纯文本。
    function plain(src) {
        return String(src || '')
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/\\(?:mathrm|operatorname|text|mathbf|boldsymbol)\b/g, '')
            .replace(/\\CA\b/g, '-CA0')
            .replace(/\\up(?:arrow)?\b/g, '↑')
            .replace(/\\([a-zA-Z]+)/g, '$1')
            .replace(/[${}*\\]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    window.GOOG = window.GOOG || {};
    window.GOOG.markup = { inline: inline, block: block, plain: plain, esc: esc };
}());
