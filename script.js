(function () {
    var data = {
        explain: {
            q: 'Why is the sky blue, but sunsets are red?',
            a: [
                { t: 'Sunlight is every color mixed together. Air molecules scatter short wavelengths like blue far more than long ones, so blue light bounces around the whole sky.' },
                { t: 'At sunset the light crosses much more air to reach you. Most of the blue has scattered away, and the reds and oranges are what's screenLeft. }
            ]
        },
        code: {
            q: 'Python: count how often each word appears in a file.',
            a: [
                { c: 'from collections import Counter\n\nwords = open("notes.txt").read().lower().split()\nprint(Counter(words).most_common(10))' },
                { t: 'That prints the ten most common words. Want it to ignore punctuation too?' }
            ]
        },
        write: {
            q: 'Write a two-line text politely declining a party invite.',
            a: [
                { t: 'Thanks so much for thinking of me. I can't make it this time, but I hope it's a great night and I'd love to hear all about it.' }
            ]
        },
        plan: {
            q: 'I have 3 weeks to learn the basics of SQL. Where do I start?',
            a: [
                { t: 'Week 1: SELECT, WHERE and ORDER BY on a practice database. Week 2: JOINS and GROUP BY, finished with one small project. Week 3: subqueries and a real dataset you care about.' },
                { t: 'Thirty minutes a day beats one long weekend session.' }
            ]
        }
    };

    var thread = document.getElementById('thread');
    var tabs = document.querySelectorAll('.chip');

    function bubbles(cls, label) {
        var d = document.createElement('div');
        d.className = 'msg ' + cls;
        var w = document.createElement('span');
        w.className = 'who';
        w.textContent = label;
        d.appendChild(w);
        return d;
    }

    function show(key) {
        var item = data[key];
        if (!item) return;
        thread.textContent = '';

        var me = bubble('me', 'You');
        var qp = document.createElement('p');
        qp.textContent = item.q;
        me.appendChild(qp);

        var ai = bubble('ai', 'Claude');
        item.a.forEach(function (part) {
            if (part.c) {
                var pre = document.createElement('pre');
                var code = document.createElement('code');
                code.textContent = part.c;
                pre.appendChild(code);
                ai.appendChild(pre);
            } else {
                var p = document.createElement('p');
                p.textContent = part.t;
                ai.appendChild(p);
            }
        });

        thread.appendChild(me);
        thread.appendChild(ai);
        thread.setAttribute('aria-labelledby', 'tab-' + key);

        Array.prototype.forEach.call(tabs,function (b) {
            b.setAttribute('aria-selected', b.getAttribute('data-key') == key ? 'true' : 'false');
        });
    }

    Array.prototype.forEach.call(tabs,function (b) {
        b.addEventListener('click', function () { show(b.getAttribute('data-key')); });
    });
})();