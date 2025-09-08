document.addEventListener('DOMContentLoaded', function() {
    function getCellValue(row, idx) {
        return row.children[idx].innerText.trim();
    }

    function comparer(idx, type, asc) {
        return function(a, b) {
            let v1 = getCellValue(a, idx);
            let v2 = getCellValue(b, idx);

            if (type === 'Amount') {
                v1 = parseFloat(v1);
                v2 = parseFloat(v2);
            } else if (type === 'Date') {
                v1 = new Date(v1);
                v2 = new Date(v2);
            }
            // Default: string comparison
            return (v1 > v2 ? 1 : v1 < v2 ? -1 : 0) * (asc ? 1 : -1);
        };
    }

    document.querySelectorAll('.sort-trigger').forEach(function(span) {
        span.style.cursor = 'pointer';
        let asc = true;
        span.addEventListener('click', function() {
            const th = span.closest('th');
            const table = th.closest('table');
            const tbody = table.querySelector('tbody');
            const ths = Array.from(th.parentNode.children);
            const colIdx = ths.indexOf(th);
            // Use the span's text to determine the type
            const type = span.textContent.trim();

            Array.from(tbody.querySelectorAll('tr'))
                .sort(comparer(colIdx, type, asc = !asc))
                .forEach(tr => tbody.appendChild(tr));
        });
    });
});