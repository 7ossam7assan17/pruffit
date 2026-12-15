"""Compact original SVG scenes in the PrüfFit picture-card palette."""
from pathlib import Path

DEST = Path('public/wortbilder')
PALETTES = {
    'blue': ('#dbeafe', '#1d4ed8', '#93c5fd'), 'violet': ('#ede9fe', '#6d28d9', '#c4b5fd'),
    'pink': ('#fce7f3', '#9d174d', '#f9a8d4'), 'red': ('#fee2e2', '#b91c1c', '#fca5a5'),
    'green': ('#dcfce7', '#166534', '#86efac'), 'sand': ('#fef3c7', '#a16207', '#fcd34d'),
    'slate': ('#f1f5f9', '#475569', '#cbd5e1'), 'orange': ('#ffedd5', '#c2410c', '#fdba74'),
}

def fill(d): return f'<path d="{d}"/>'
def line(d, more=''): return f'<path d="{d}" fill="none"{more}/>'
def circle(x,y,r,f='accent'): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"/>'
def rect(x,y,w,h,r=4,f='pale'): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}"/>'
def accent(d): return f'<path d="{d}" fill="accent"/>'


def palt(d): return f'<path d="{d}" fill="#e2e8f0" stroke="ink" stroke-width="3"/>'
def limb(d, w=16): return (f'<path d="{d}" fill="none" stroke="ink" stroke-width="{w+6}" stroke-linecap="round"/>'
                         f'<path d="{d}" fill="none" stroke="#e2e8f0" stroke-width="{w}" stroke-linecap="round"/>')

def write(prefix, scenes):
    for key,(palette,draw) in scenes.items():
        x,y,z=PALETTES[palette]
        draw=draw.replace('"pale"',f'"{x}"').replace('"ink"',f'"{y}"').replace('"accent"',f'"{z}"')
        body=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g fill="{x}" stroke="{y}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{draw}</g></svg>'
        (DEST/f'{prefix}-{key}.svg').write_text(body,encoding='utf8')

shirt='M43 25 34 27 12 40 19 61 34 55V96H86V55L101 61 108 40 86 27 77 25Q75 43 60 43T43 25Z'
button= lambda y: circle(61,y,2,'ink')
clothes = {
 't-shirt':('blue',fill(shirt)+line('M34 90H86M16 53L28 49M104 53L92 49')+accent('M52 55H68V68H52Z')),
 'hemd':('slate',fill('M43 23 24 37 15 91 28 94 39 57 35 100H85L81 57 91 94 105 91 96 37 77 23Z')+accent('M43 23 59 30 52 47 38 31ZM77 23 61 30 68 47 82 31Z')+line('M60 36V100M75 54H83V65H75Z')+''.join(button(y) for y in [54,67,80])),
 'hose':('blue',fill('M35 20H85L91 100H67L59 57 53 100H29Z')+accent('M35 20H85V32H35Z')+line('M39 36Q40 47 49 49M81 36Q80 47 71 49M59 32V49M31 91H54M66 91H89')+circle(62,25,2,'ink')),
 'rock':('red',fill('M43 22H77L102 96Q60 109 18 96Z')+accent('M43 22H77L81 34H39Z')+line('M51 36L43 96M60 36V99M69 36L77 96M25 88Q60 97 95 88')),
 'kleid':('pink',fill('M44 16Q60 29 76 16L82 39 74 54Q80 72 99 103Q60 113 21 103Q40 72 46 54L38 39Z')+accent('M46 54H74L79 65Q60 71 41 65Z')+''.join(circle(x,y,4,'#fff') for x,y in [(36,94),(53,84),(66,96),(78,83)])),
 'schuh':('orange',fill('M15 77 28 55 43 54 54 64 70 66 83 73 99 73Q105 75 105 87L101 94H18Q12 89 15 77Z')+accent('M15 84H103L101 94H18Z')+line('M36 57 42 68M44 61 50 72M51 65 57 74M72 70 82 80')),
 'socke':('violet',fill('M41 16H71V59Q76 74 93 72Q105 72 105 85Q105 103 85 102L56 94Q40 91 41 72Z')+accent('M41 16H71V31H41ZM76 99Q74 84 85 73Q105 70 105 85Q105 99 90 102Z')+line('M49 18V28M57 18V28M65 18V28M42 68Q55 66 60 80L57 93')),
 'hut':('sand',fill('M30 69 39 39Q52 28 63 35Q81 26 88 43L94 70Z')+accent('M33 59Q62 67 92 59L94 72H30Z')+fill('M24 67Q18 68 10 77Q17 91 59 92Q101 92 111 76Q100 69 93 68Q62 80 24 67Z')),
 'schal':('red',fill('M47 31Q51 11 79 22Q96 27 87 44Q82 54 67 57L64 91 46 98 45 54 35 71 30 103 13 99 19 58 32 36Z')+accent('M46 34Q64 42 87 34V45Q74 56 50 45L45 54 38 44Z')+line('M16 98L14 110M22 101V111M28 102L27 112M50 97V107M57 94L56 105M63 91L61 103')),
 'handschuh':('green',fill('M34 88 21 62Q19 56 24 52Q28 50 34 59L39 62V30Q39 23 45 23Q50 23 50 31V49 22Q51 14 56 15Q62 16 62 23V47 24Q62 17 69 19Q73 20 73 28V50 35Q73 28 79 30Q84 33 84 40V71Q82 84 76 90L76 103H41V91Z')+accent('M37 88H78V105H37Z')+line('M43 94V101M52 94V101M61 94V101M70 94V101')),
 'guertel':('sand',accent('M17 48H104V73H17Q12 73 12 68V53Q12 48 17 48Z')+rect(15,41,37,39,5,'#fff7ed')+rect(23,49,21,23,2,'#fde68a')+line('M49 59H30')+''.join(circle(x,60,2,'ink') for x in [65,75,85,95])),
 'stiefel':('orange',fill('M39 20H80L77 61 88 69 103 74Q109 76 108 90L104 99H34V80L40 66Z')+accent('M38 20H80V31H38ZM33 88H108L104 99H34Z')+line('M44 43H70M44 55H70M40 75Q52 75 54 86M79 65L74 76')),
 'mantel':('sand',fill('M46 19 28 31 15 82 29 87 40 55 30 109H90L80 55 91 87 105 82 92 31 74 19Z')+accent('M46 19L32 34 48 42 43 48 60 68 55 30ZM74 19L88 34 72 42 77 48 60 68 65 30Z')+line('M60 66V109M39 77 49 80M81 77 71 80')+circle(66,79,2,'ink')+circle(66,93,2,'ink')),
 'badeanzug':('blue',fill('M41 18H47Q48 39 60 39T73 18H79L82 42Q77 57 86 69L91 79Q74 80 65 103H55Q46 80 29 79L34 69Q43 57 38 42Z')+accent('M38 57Q60 67 82 57L85 66Q60 78 35 66Z')+line('M12 100Q17 96 22 100T32 100M88 100Q93 96 98 100T108 100')),
 'kapuze':('violet',fill('M29 74Q13 46 36 25Q55 9 81 27Q96 42 95 62L76 89H37Z')+accent('M69 25Q85 33 85 52Q84 71 71 81L46 78Q64 58 61 39Z')+fill('M25 77Q62 91 91 71L100 89Q62 106 22 91Z')+line('M41 94V109M72 99V112')),
 'reissverschluss':('slate',fill('M42 14H78V101H42Z')+accent('M42 14H53V101H42ZM67 14H78V101H67Z')+line('M60 13V101M53 26H65M55 35H67M53 44H65M55 53H67M53 62H65M55 71H67M53 80H65M55 89H67')+rect(54,48,15,26,4,'#dbeafe')+circle(61,65,2,'#fff')),
 'knopfloch':('pink',rect(14,26,92,68,12)+line('M22 42H98M22 80H98', ' stroke-dasharray="6 4"')+rect(56,54,34,12,6,'ink')+circle(34,61,14,'accent')+''.join(circle(x,y,1,'ink') for x,y in [(31,57),(37,57),(31,64),(37,64)])),
 'stoff':('violet',fill('M22 30H85Q94 30 94 41V64Q94 79 110 87H38Q22 82 22 65Z')+accent('M38 87Q32 76 45 68H75Q71 76 81 87Z')+rect(14,27,18,47,8)+circle(23,66,3,'#fff')+line('M45 42H78M43 52H78M51 34V62M66 34V62', ' opacity=".65"')),
 'futter':('violet',fill('M39 25 22 33 12 87 25 92 35 59 29 107H91L85 59 95 92 108 87 98 33 81 25Z')+accent('M43 25L57 39 60 101H37L47 44ZM77 25L63 39 60 101H84L75 44Z')+line('M45 47L53 55M43 60L55 72M43 74L55 86M75 47L67 55M77 60L65 72M77 74L65 86', ' opacity=".7"')),
 'aermel':('blue',fill('M34 25Q43 17 57 22L67 35 50 53 44 97 20 94 27 50 19 44Z')+accent('M19 84L46 88 44 100 17 96Z')+line('M32 44L48 48M74 64L96 44M87 44H96V53M65 67L75 74')),
 'pflegeetikett':('slate',rect(24,15,72,90,5,'#fff')+line('M26 28H94', ' stroke-dasharray="4 4"')+fill('M38 48L43 66H62L67 48Q61 43 56 48T48 48T38 48Z')+line('M76 48L88 66H67ZM40 79H63V93H40ZM70 79H90V93H70Z')+circle(80,86,4,'accent')),
 'warnweste':('orange',fill('M39 17H49L59 43 71 17H81Q80 44 97 51L94 105H26L23 51Q40 43 39 17Z')+line('M60 45V105')+fill('M26 62H94V72H26Z M26 80H94V89H26Z').replace('<path ', '<path fill="#fff" ')),
 'schnittmuster':('sand',rect(17,19,86,84,5)+line('M33 27V95M50 27V95M68 27V95M85 27V95M23 40H98M23 58H98M23 76H98',' opacity=".3"')+fill('M35 42L53 31 68 31 78 46 75 55 68 51 70 88H43L45 56 38 58Z')+line('M59 39V81M53 75L59 81 65 75M53 45L59 39 65 45')),
 'nahtzugabe':('pink',fill('M28 27H86V53Q66 57 66 97H28Z')+accent('M28 27H86V39H40V97H28Z')+line('M41 42H83M41 42V95', ' stroke-dasharray="5 3"')+line('M72 76H101M72 66V86M101 66V86M80 76L74 72M80 76L74 80M93 76L99 72M93 76L99 80')),
 'schutzkleidung':('green',fill('M47 30Q47 14 60 14T73 30L87 38 102 70 90 77 79 56 79 107H64L60 81 56 107H41V56L30 77 18 70 33 38Z')+accent('M46 30Q60 39 74 30L69 24H51Z')+line('M60 38V76M22 66L33 70M87 70L98 66M43 97H53M67 97H77')+rect(68,48,11,11,2,'#fff')),
}

def ellipse(x,y,rx,ry,f='pale'): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{f}"/>'
def pine(x,y): return f'<g transform="translate({x} {y})">'+fill('M0 36L10 21H5L17 2 29 21H24L35 36H20V43H15V36Z')+'</g>'
def eyes(x,y,r=2): return circle(x,y,r,'ink')

nature = {
 'baum':('green',fill('M55 52H65V102H55Z')+fill('M38 67Q16 51 34 35Q36 14 56 20Q77 7 88 29Q107 40 90 59Q75 79 60 68Q53 74 38 67Z')+line('M60 54V77M60 63L48 50M60 62L75 48M24 102H97')),
 'blume':('pink',line('M59 60V104')+accent('M59 89Q40 90 33 74Q51 74 59 89ZM59 98Q79 97 89 81Q72 82 59 98Z')+fill('M59 30Q45 8 59 13Q74 8 73 31Q94 19 93 34Q98 50 78 51Q91 66 76 70Q64 77 59 58Q45 78 36 65Q23 55 42 49Q21 39 29 29Q43 20 59 30Z')+circle(59,44,10,'#fde68a')),
 'berg':('slate',fill('M9 96 56 21 75 49 83 39 111 96Z')+accent('M56 21 73 48 66 44 59 50 51 43 43 47Z')+line('M75 49L66 61 81 96M18 103H102')),
 'fluss':('blue',accent('M48 17Q80 28 62 41Q52 52 72 59Q99 70 66 84Q56 88 76 105H32Q9 87 43 72Q52 68 34 62Q16 54 39 38Q57 27 42 17Z')+line('M22 28V39M17 33H27M90 36V52M84 44H96M22 77V91M15 84H29M100 71V88')),
 'see':('blue',ellipse(61,69,47,27,'accent')+line('M28 65Q42 61 54 65T81 65M51 79Q65 75 82 79M21 42Q31 27 44 37M71 41Q81 29 103 43M17 87V104M23 91V106M105 89V101')),
 'wald':('green',pine(42,20)+pine(14,49)+pine(72,47)+line('M15 100Q62 94 104 100')),
 'strand':('sand',fill('M12 49Q35 44 50 52T83 53Q99 49 108 56V96H12Z')+accent('M12 49Q35 43 50 51T81 52Q96 48 108 56V69Q88 58 70 64T38 64Q24 58 12 68Z').replace('fill="accent"','fill="#bae6fd"')+line('M26 78Q34 73 41 78M83 82L91 70M87 72Q96 70 102 77')+circle(93,27,10,'#fde68a')),
 'insel':('sand',ellipse(59,75,48,25,'#bae6fd')+accent('M24 78Q43 53 63 56Q88 58 97 78Q62 90 24 78Z')+line('M54 70L59 36M59 36Q48 23 37 31M59 36Q71 21 83 35M59 36Q74 33 79 46M15 84L23 84M99 84L107 84')),
 'tal':('green',fill('M12 42 36 23 51 55 62 74 86 34 106 53V98H12Z')+accent('M12 70Q36 65 55 81Q72 91 106 67V98H12Z')+line('M61 74Q52 79 63 85T56 98')),
 'wiese':('green',fill('M10 61Q29 47 57 63Q83 53 110 62V102H10Z')+line('M23 90L24 76M31 95L38 82M48 88L49 69M72 96V78M95 93L92 74')+circle(24,73,4,'#fde68a')+circle(49,66,5,'#f9a8d4')+circle(73,75,4,'#fff')+circle(92,71,4,'#c4b5fd')),
 'stein':('slate',fill('M19 76L28 59 41 50 54 61 59 77Z')+accent('M46 84L56 52 70 38 90 46 104 77 94 90H58Z')+line('M56 52L76 59 90 46M76 59L80 85M22 94H108')),
 'blatt':('green',accent('M21 89Q17 36 95 23Q101 86 43 94Z')+line('M22 99L78 43M43 80L39 58M56 68L78 73M67 56V38')),
 'ast':('sand',fill('M18 97 24 83 42 69 62 52 84 38 98 45 82 49 69 63 68 73 88 69 99 73 88 81 65 84 42 100Z')+line('M43 69L39 52 27 45M60 55L57 33 68 25')+circle(54,44,4,'#86efac')+circle(72,24,4,'#86efac')),
 'pilz':('red',fill('M47 61Q52 74 42 97Q60 109 79 97Q69 74 74 61Z').replace('<path ','<path fill="#fef3c7" ')+accent('M18 61Q25 30 45 22Q68 10 90 36Q99 46 103 62Q61 73 18 61Z')+circle(43,45,5,'#fff')+circle(60,32,4,'#fff')+circle(79,49,5,'#fff')+line('M22 104H100')),
 'hoehle':('slate',fill('M8 93 24 52 41 35 53 20 78 27 91 53 112 93Z')+accent('M34 93Q32 65 53 53Q67 48 79 63L89 93Z').replace('fill="accent"','fill="#334155"')+line('M23 58L38 60 43 47M82 39L74 47M18 100H102')),
 'wasserfall':('blue',fill('M9 93 22 47 48 30 65 35 74 19 94 25 111 93Z').replace('<path ','<path fill="#cbd5e1" ')+accent('M46 30Q61 33 74 19Q76 42 66 59V78Q91 76 100 91Q88 107 41 104Q17 101 13 94Q20 83 45 79Z')+line('M54 42V76M62 39V73M35 92Q53 87 69 92T89 91')),
 'kueste':('blue',rect(13,19,94,82,8)+accent('M13 19H61L68 33 50 46 64 59 47 71 51 84 31 101H13Z').replace('fill="accent"','fill="#fde68a"')+line('M74 52Q80 48 87 52T99 52M66 77Q74 72 83 77T99 77M24 42H36')),
 'fels':('slate',fill('M15 86 25 46 51 28 71 43 91 43 106 69 97 93 73 97H27Z')+accent('M25 46L54 55 51 28 71 43 91 43 81 63 97 93 73 97 69 74 54 55Z')+line('M16 102H105')),
 'quelle':('blue',fill('M13 84 29 59 48 59 62 38 77 53 86 48 108 87Z').replace('<path ','<path fill="#cbd5e1" ')+accent('M58 65Q65 64 67 75Q73 86 89 91Q94 98 76 103H38Q28 101 30 96Q37 90 50 88Q60 83 58 65Z')+line('M44 96Q57 91 68 96T82 97')+circle(59,54,3,'accent')+circle(67,47,2,'accent')),
 'duene':('sand',fill('M11 89Q40 32 62 60Q77 47 109 76V102H11Z')+accent('M11 89Q40 59 60 78Q81 70 109 84V102H11Z')+line('M21 90Q37 80 49 85M73 91Q88 85 100 90M42 38Q56 31 65 36')),
 'wurzel':('sand',fill('M13 62Q61 50 108 62V107H13Z')+accent('M51 23H65L64 64 83 73 103 81 98 86 77 81 64 75 56 93 40 101 38 96 50 89 54 75 35 81 20 93 17 88 33 74 51 68Z')+line('M24 64L30 51M89 62L96 54M75 83L87 97M68 76L72 101')),
 'flussdelta':('blue',rect(12,17,96,88,7)+accent('M12 17H108V75L92 64 81 74 64 65 52 78 37 63 25 72 12 64Z').replace('fill="accent"','fill="#bbf7d0"')+line('M59 20Q52 31 59 46L51 63 35 83M59 46L69 57 81 82M54 57L62 75 53 90M50 55L38 63 25 82')+line('M17 94H33M79 92H98')),
 'gletscher':('blue',fill('M10 75 42 28 57 48 78 18 110 75Z').replace('<path ','<path fill="#cbd5e1" ')+accent('M42 28 45 53 58 59 68 49 78 18 92 42 82 61 75 82 61 104H33L44 86 47 76 28 62Z')+line('M51 60L59 67 53 75M77 53L67 66 72 71M53 85L43 94M66 84L62 93')),
 'gebirgspass':('slate',fill('M9 91 40 23 54 54 68 60 85 31 111 91Z')+accent('M41 23 48 39 42 37 38 43 34 40ZM85 31 91 45 86 43 82 48 79 45Z')+fill('M45 105Q79 85 60 75Q55 71 60 60H66Q67 67 74 72Q96 91 72 105Z').replace('<path ','<path fill="#fff" ')+line('M57 102Q80 88 70 78L65 74', ' stroke-dasharray="4 5"')),
 'gezeiten':('blue',rect(14,21,92,77,9)+accent('M14 63Q31 60 46 65T76 65 106 61V98H14Z')+line('M26 47H94', ' stroke-dasharray="5 5"')+line('M39 74V40L32 47M39 40L46 47M79 39V76L72 69M79 76L86 69')+line('M28 88Q39 84 50 88T74 88 96 88')),
}

animals = {
 'hund':('sand',fill('M28 69Q15 68 17 45L23 37 31 43 36 51 58 52 62 32 75 27 88 37 102 42 98 55 86 59 85 94H74L73 72H52L49 94H39L38 71Z')+accent('M75 27Q65 17 60 30L61 49 73 42Z')+eyes(82,40)+line('M32 71V88M87 52H94')),
 'katze':('violet',fill('M33 70Q39 51 57 56L56 32 67 43 81 43 91 31 92 58Q90 75 75 76L77 96H49Q31 95 33 70Z')+line('M37 92Q10 87 19 64M62 96L64 82M65 63L52 61M83 63L103 60M64 69L54 74M83 69L102 74')+eyes(68,54)+eyes(82,54)+circle(75,63,2,'accent')),
 'vogel':('blue',fill('M13 78L27 64Q25 56 18 50Q34 51 44 60Q56 53 59 40Q63 29 77 30Q90 30 93 45L103 48 91 54Q88 78 64 82L47 89 43 83Z')+accent('M38 66Q53 52 74 52Q64 70 53 73Z')+eyes(82,42)+line('M63 86L56 98H48M73 84L71 97H64')),
 'fisch':('blue',ellipse(64,60,33,21,'accent')+fill('M35 58L15 43V76Z')+fill('M55 40L64 29 76 41Z')+eyes(81,57)+line('M74 47Q61 60 74 73M98 62H91')+circle(106,54,3,'#fff')+circle(104,43,4,'#fff')),
 'pferd':('sand',fill('M19 71Q12 55 21 46Q26 61 37 63Q46 52 70 53L76 36 83 24 91 35 101 47 106 57 95 65 84 61 81 77 83 99H71L66 78 47 79 38 99H26L31 76Z')+accent('M80 34Q71 38 67 51L64 59 75 61 84 41Z')+eyes(92,47)+line('M97 57H102')),
 'kuh':('slate',fill('M24 54Q33 41 67 46L77 42 79 31 87 39 96 36 103 27 105 42 109 50 108 69 91 74 84 69V95H74L70 75H49L47 95H36L34 75 24 70Z')+accent('M31 48Q50 52 41 66Q33 72 24 65V55Z M54 48Q70 46 72 60Q64 68 54 58Z')+ellipse(96,65,12,8,'#f9a8d4')+eyes(94,50)+line('M24 56Q12 58 14 74')),
 'schaf':('slate',fill('M21 65Q12 55 22 46Q18 32 34 33Q37 20 53 30Q64 21 73 33Q91 30 93 45Q108 48 99 62Q102 78 86 80Q72 89 59 83Q47 88 37 80Q22 83 21 65Z')+ellipse(85,61,14,17,'accent')+line('M35 80V99M52 83V99M73 84V98M87 78V97')+eyes(90,58)),
 'maus':('slate',ellipse(58,69,28,20,'accent')+fill('M68 62Q77 43 90 55L104 68 87 78Z')+circle(78,51,9,'#fce7f3')+line('M31 72Q12 71 14 55Q15 46 24 48M98 71L111 75M99 69L112 67')+eyes(90,63)),
 'ente':('sand',fill('M13 63Q29 68 43 64Q59 60 64 49Q59 34 74 30Q87 29 91 46L106 50 106 56 89 57Q86 77 61 82Q28 84 13 63Z')+accent('M32 65Q53 64 66 57Q61 74 41 72Z')+eyes(83,44)+line('M22 94Q34 90 49 94T77 94T100 94')),
 'igel':('sand',accent('M14 70 17 55 27 60 29 44 41 48 50 36 59 44 69 35 76 48 86 45 88 60 94 63 92 82H25Q14 80 14 70Z')+fill('M75 57Q92 54 96 65L108 68 101 80 86 83 76 77Z')+eyes(93,66)+line('M34 60L39 69M48 56L55 66M60 54L64 63M24 89H102')),
 'kaninchen':('pink',fill('M23 81Q22 65 43 59L59 59 58 29Q58 16 65 17Q73 17 73 32L74 46 80 24Q85 14 92 20Q97 24 89 44L86 54Q100 63 93 77Q88 85 77 83L79 94H34Z')+circle(24,72,8,'#fff')+eyes(86,65)+line('M88 73L102 78M69 80Q50 80 49 91')),
 'frosch':('green',fill('M24 75 33 61Q35 34 60 34Q83 34 86 59L99 74 89 84 73 78Q60 91 46 78L31 84Z')+circle(42,42,10,'#fff')+circle(75,40,10,'#fff')+eyes(43,42)+eyes(76,40)+line('M47 63Q59 74 72 61M27 85L17 91 29 92M96 85L105 92H94')),
 'schmetterling':('pink',fill('M58 56Q35 16 16 33Q6 47 27 67Q10 83 30 94Q46 91 58 75Z M62 56Q85 16 104 33Q114 47 93 67Q110 83 90 94Q74 91 62 75Z')+ellipse(60,66,4,21,'ink')+line('M58 44L49 32M62 44L71 32')+circle(35,51,7,'accent')+circle(85,51,7,'accent')+circle(35,79,4,'#fff')+circle(85,79,4,'#fff')),
 'biene':('sand',ellipse(54,39,17,10,'#dbeafe')+ellipse(78,41,14,10,'#dbeafe')+ellipse(60,65,33,18,'accent')+line('M44 53L52 79M56 48L64 82M69 51L77 78M28 64L19 67M88 54L96 40M84 52L85 40')+eyes(85,65)),
 'schnecke':('sand',fill('M14 83H26Q29 67 56 66H84L89 52Q93 44 99 54L102 70Q113 71 107 81 101 89 77 89H14Z')+circle(50,60,23,'#f9a8d4')+line('M54 68Q67 62 57 51Q44 43 39 54Q37 61 45 65M92 54L88 42M100 54L103 43')+eyes(94,62)),
 'fuchs':('orange',fill('M16 81Q26 63 44 68Q29 57 15 67Q21 49 45 54L55 61 62 50 64 32 74 42 87 37 92 53 104 62 96 72 80 73 75 92H64L62 77 50 79 45 92H21Z')+accent('M16 81Q27 66 42 71L35 83H16Z').replace('fill="accent"','fill="#fff"')+eyes(88,57)+line('M82 66L96 68')),
 'eule':('sand',fill('M28 84V43L31 24 44 32 57 29 73 32 90 24 93 43V84Q77 101 61 101Q42 101 28 84Z')+circle(47,53,13,'#fff')+circle(75,53,13,'#fff')+eyes(47,54,4)+eyes(75,54,4)+accent('M61 62L55 68 61 76 67 68Z')+line('M43 83L49 87M57 85L63 90M72 84L77 87M20 104H103')),
 'fledermaus':('violet',accent('M13 39Q34 41 45 53L51 39 55 52H65L69 39 75 53Q88 42 107 39Q93 55 98 73Q79 68 76 88Q67 81 60 96Q52 82 44 88Q40 68 22 73Q27 56 13 39Z')+eyes(55,61)+eyes(65,61)+line('M45 53L44 88M75 53L76 88M29 51L31 68M90 52L89 68')),
 'kralle':('slate',accent('M16 75Q24 60 39 61L52 68 49 87H24Z')+fill('M41 61Q48 43 64 39Q76 35 74 23Q91 37 76 53L63 63 55 77Z M55 70Q67 58 81 59Q95 57 97 46Q104 65 92 71L77 75 66 84Z')+line('M20 95H96')),
 'schnabel':('sand',fill('M24 90Q20 50 35 36Q47 24 66 34Q78 40 83 53L82 74 62 80 59 91Z').replace('<path ','<path fill="#dbeafe" ')+accent('M76 48Q98 49 109 60L77 67Z')+line('M78 60H102')+eyes(62,47,3)+line('M24 96H63')),
 'fell':('orange',fill('M16 75 23 52 38 50 48 35 63 43 75 32 82 45 102 47 107 73 100 87 79 83 62 96 49 88 38 94 24 84Z')+line('M32 57Q38 63 33 72M46 51Q54 58 46 77M62 53Q69 61 60 82M76 48Q87 60 75 73M93 52Q98 62 92 72')),
 'guerteltier':('slate',ellipse(53,63,33,23,'accent')+fill('M73 57Q90 54 101 68L107 75 92 78 77 76Z')+line('M22 69L9 83M40 83L35 95H43M64 83L60 94H68M43 42Q43 56 34 71M54 40Q58 57 43 82M65 42Q70 61 56 85M75 49Q80 63 69 83')+eyes(93,67)),
 'schnabeltier':('sand',ellipse(48,68,26,17,'accent')+fill('M20 63Q6 60 12 76L24 79 30 71Z')+ellipse(73,59,14,13)+accent('M83 56Q101 48 110 60Q107 66 91 68L82 65Z')+eyes(77,54)+line('M41 80L35 93 46 90M62 79L68 91 77 86M26 96Q42 93 55 96T87 96')),
 'seepferdchen':('orange',accent('M60 93Q41 85 48 72Q55 61 64 65L72 49 66 38 54 35 60 21 76 17 79 26 89 33 85 41 76 41 83 56 78 71Q73 86 61 84Q55 82 60 77Q66 71 69 80Q67 91 60 93Z')+line('M64 52L54 46 55 61M81 49L72 53M82 58L74 61M78 67L72 68M26 98Q36 81 30 67M34 96Q38 89 43 86')+eyes(73,31,3)+circle(95,25,4,'#fff')),
 'libellenlarve':('green',ellipse(55,54,12,11,'accent')+fill('M50 61Q58 54 68 61L90 82Q100 90 87 93L61 80Z')+line('M59 60L59 42 50 34M62 64L75 50 86 48M66 69L84 62 96 65M66 74L54 89V98M75 81L70 95 77 102M86 79L93 73M82 76L90 69M20 85Q26 82 33 85T48 84M16 94H40')+eyes(49,53)+eyes(56,48)),
}

def arc(d, more=''): return f'<path d="{d}" fill="none"{more}/>'
def small(x,y,r=2,f='ink'): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"/>'

haushalt = {
 'tisch':('sand',rect(12,44,96,14,4)+fill('M20 58H28V104H20Z M92 58H100V104H92Z')+line('M18 104H102M30 72H90')+rect(36,24,44,18,3,'#fff')+line('M44 32H72M44 37H62')),
 'stuhl':('blue',rect(30,20,56,12,4)+fill('M36 32H46V64H36Z M70 32H80V64H70Z')+rect(24,62,68,12,4)+fill('M30 74H38V104H30Z M86 74H94V104H86Z')+line('M42 46H74')),
 'bett':('violet',rect(12,60,96,40,6)+rect(20,34,30,26,5,'#fff')+fill('M18 58H102V68H18Z')+accent('M18 68H102V100H18Z')+fill('M18 96H102V104H18Z')+line('M14 104H106')),
 'lampe':('orange',fill('M40 46H80L92 84H28Z')+accent('M28 84H92V92H28Z')+line('M60 92V104M36 104H84')+line('M52 62V76M68 62V76', ' opacity=".5"')),
 'spiegel':('blue',f'<ellipse cx="60" cy="54" rx="34" ry="40" fill="#e2e8f0"/>'+arc('M40 34Q34 50 44 68')+fill('M50 94H70L78 106H42Z')+line('M60 94V78')),
 'schrank':('sand',rect(22,20,76,84,4)+line('M60 20V104M48 56V70M72 56V70')+rect(30,30,20,10,2,'#fff')+rect(70,30,20,10,2,'#fff')),
 'tuer':('sand',rect(24,14,72,92,3)+rect(32,22,56,84,2,'#f8fafc')+line('M60 22V106')+circle(54,66,3,'ink')+circle(66,66,3,'ink')+line('M18 108H102')),
 'fenster':('blue',rect(18,18,84,84,4)+rect(26,26,68,68,2,'#e0f2fe')+line('M60 26V94M26 60H94')+fill('M14 102H106V110H14Z')+line('M34 42Q42 36 50 42', ' opacity=".6"')),
 'staubsauger':('red',fill('M20 74Q22 56 40 56H66Q84 56 86 74V88H20Z')+rect(46,36,26,20,5)+arc('M86 70Q104 62 106 40')+fill('M96 34H112L108 46H98Z')+circle(32,94,7,'ink')+circle(74,94,7,'ink')+line('M30 66H74')),
 'buegeleisen':('slate',fill('M14 86 18 66Q22 58 34 58H88Q104 58 108 86Z')+accent('M10 86H110V96H10Z')+arc('M46 58Q44 36 68 36Q88 36 86 58')+rect(28,66,22,10,3,'#fff')+arc('M96 60Q112 50 106 30')+circle(106,28,4,'accent')+line('M20 78H40')),
 'eimer':('blue',fill('M32 46H88L80 104H40Z')+accent('M28 38H92V50H28Z')+arc('M36 38Q60 4 84 38')+line('M36 66H84M38 82H82')+arc('M44 62Q60 56 76 62')),
 'besen':('sand',line('M78 12L56 66')+fill('M34 66H70L86 104H18Z')+accent('M34 66H70V74H34Z')+line('M30 82L28 104M40 80L38 104M50 78L49 104M60 78L60 104M70 80L72 104')),
 'handtuch':('pink',line('M8 24H112')+circle(8,24,5)+circle(112,24,5)+line('M20 24V10M100 24V10')+fill('M36 24H84V88Q60 100 36 88Z')+accent('M36 72H84V88Q60 100 36 88Z')+line('M48 30V78M60 30V84M72 30V78')),
 'vorhang':('violet',rect(8,8,104,8,4)+circle(8,12,6)+circle(112,12,6)+fill('M18 16Q40 50 34 108H12Q12 54 18 16Z')+accent('M50 16Q64 54 58 108H34Q40 50 18 16Z')+fill('M102 16Q80 50 86 108H108Q108 54 102 16Z')+accent('M70 16Q56 54 62 108H86Q80 50 102 16Z')+line('M40 60H48M80 60H72')),
 'waeschestaender':('blue',line('M14 66H106M22 66L34 24M98 66L86 24M22 66L34 104M98 66L86 104')+fill('M40 30H62V58H40Z')+accent('M66 26H82V52H66Z')+fill('M36 70H58V96H36Z')),
 'steckdose':('slate',rect(30,20,60,72,10)+f'<circle cx="60" cy="52" r="16" fill="#fff"/>'+rect(52,46,5,12,2,'ink')+rect(63,46,5,12,2,'ink')+line('M46 78H74M60 92V108M44 108H76')),
 'mehrfachsteckdose':('slate',rect(8,52,104,30,6)+f'<circle cx="28" cy="67" r="10" fill="#fff"/><circle cx="58" cy="67" r="10" fill="#fff"/><circle cx="88" cy="67" r="10" fill="#fff"/>'+rect(25,62,4,10,2,'ink')+rect(55,62,4,10,2,'ink')+rect(85,62,4,10,2,'ink')+line('M8 67Q2 67 2 40')+rect(96,30,16,10,3,'#fff')+line('M104 30V18')),
 'wasserkocher':('red',fill('M30 46H82Q88 46 88 54V96Q88 104 80 104H38Q30 104 30 96Z')+accent('M88 60H100Q108 60 108 70T100 80H88Z')+arc('M38 46Q44 20 68 20Q80 20 82 46')+line('M40 60V88M54 60V90M68 60V88')+rect(26,104,64,8,3,'ink')),
 'sicherung':('slate',rect(16,18,88,84,4)+rect(24,26,72,24,2,'#fff')+line('M36 38H84M36 44H60')+rect(26,58,20,20,3,'#fff')+rect(52,58,20,20,3,'#fff')+rect(78,58,18,20,3,'#fff')+accent('M32 64H42V72H32Z')+line('M58 68H66M84 68H90M24 90H96')),
 'duschkopf':('blue',arc('M56 20V44')+fill('M44 44H76L84 60H36Z')+accent('M36 60H84V66H36Z')+line('M44 74V84M56 74V88M68 74V84M50 92V100M62 92V100')+line('M56 12H56')),
 'abzugshaube':('slate',fill('M34 20H86V34H34Z')+accent('M28 34H92L104 56H16Z')+line('M46 56V64M60 56V64M74 56V64')+rect(20,86,80,18,3)+line('M32 92H88')),
 'rauchmelder':('red',f'<circle cx="60" cy="52" r="30" fill="#fee2e2"/>'+f'<circle cx="60" cy="52" r="20" fill="#fff"/>'+accent('M60 40L64 52 60 62 56 52Z')+line('M44 34Q60 22 76 34M26 76Q60 94 94 76')+line('M20 88Q30 82 40 88T60 88T80 88T100 88')),
 'wasserzaehler':('blue',f'<circle cx="52" cy="62" r="32" fill="#fff"/>'+f'<circle cx="52" cy="62" r="24" fill="#e0f2fe"/>'+line('M52 62L40 50M52 62L64 56')+line('M26 62H20M52 30V24M78 62H84')+rect(86,46,20,44,4,'#fef3c7')+line('M92 56H100M92 66H100M92 76H100')),
 'dichtung':('slate',arc('M48 12V40Q48 52 60 52H72')+fill('M72 44H88V64H72Z')+f'<circle cx="80" cy="54" r="14" fill="none"/>'+f'<circle cx="80" cy="54" r="8" fill="#fff"/>'+line('M80 72V82')+circle(80,90,4,'accent')+circle(80,102,3,'accent')),
 'durchlauferhitzer':('orange',rect(28,20,64,76,6)+rect(36,30,48,26,3,'#fff')+accent('M44 36H60V50H44Z')+line('M66 40H78M66 46H78')+line('M18 96H28V64H18M92 96H102V64H92')+rect(44,66,32,18,3,'#fff')+line('M52 76H68')),
}

koerper = {
 'auge':('blue',accent('M14 62Q60 20 106 62Q60 104 14 62Z')+f'<circle cx="60" cy="62" r="18" fill="#e0f2fe"/>'+f'<circle cx="60" cy="62" r="9" fill="#334155"/>'+circle(54,55,4,'#fff')+line('M18 46Q40 30 62 26')),
 'ohr':('pink',fill('M62 20Q34 22 30 48Q26 74 46 84Q56 90 56 104Q56 112 66 110Q78 108 76 92Q74 74 84 62Q96 48 90 34Q84 20 62 20Z')+arc('M58 34Q42 38 42 56Q42 70 54 76Q62 80 60 96')+accent('M70 44Q78 50 74 62')),
 'hand':('sand',fill('M30 104V66L20 54Q14 46 22 42Q28 40 34 50L38 56V26Q38 18 45 18Q51 18 51 27V48 18Q51 10 58 10Q65 10 65 19V47 22Q65 15 72 16Q78 18 78 26V50 34Q78 28 84 31Q90 35 90 43V76Q86 96 70 104Z')+line('M38 66H88M45 78H84M52 90H80')),
 'fuss':('sand',palt('M26 18H54V58Q54 70 66 72Q86 74 92 84Q100 96 86 104H34Q22 104 22 90V18Z')+accent('M22 94H94V104H22Z')+line('M62 88V96M72 88V96M82 88V96M40 40H48')),
 'mund':('red',accent('M18 62Q38 34 60 44Q82 34 102 62Q82 92 60 84Q38 92 18 62Z')+f'<path d="M24 60Q60 74 96 60Q82 84 60 78Q38 84 24 60Z" fill="#fff"/>'+line('M24 60Q60 74 96 60')),
 'nase':('sand',palt('M46 10Q80 10 82 42L84 56Q96 62 94 74Q92 84 80 84H42Q26 82 26 68Q26 60 36 56L44 50 42 30Q42 10 46 10Z')+accent('M82 42Q94 50 92 62Q90 72 80 72L76 56Z')+line('M70 66Q64 70 66 76')+small(60,38,3)),
 'zahn':('blue',fill('M60 18Q84 14 92 34Q100 52 94 78Q90 102 78 100Q68 98 66 80Q64 68 60 68Q56 68 54 80Q52 98 42 100Q30 102 26 78Q20 52 28 34Q36 14 60 18Z')+line('M60 30V56M44 40Q40 52 42 62M76 40Q80 52 78 62')),
 'haar':('sand',accent('M22 40Q30 16 52 24Q70 30 74 52Q78 76 62 92Q50 104 40 92Q32 82 44 74Q56 66 52 52Q48 38 34 42Q24 46 22 40Z')+line('M30 34Q44 24 60 34M46 88Q62 82 60 64')+f'<circle cx="88" cy="76" r="10" fill="none"/>'),
 'hals':('violet',f'<circle cx="60" cy="26" r="18" fill="#e2e8f0" stroke="ink" stroke-width="3"/>'+palt('M30 90Q34 62 60 62Q86 62 90 90Z')+accent('M48 42H72V64H48Z')+line('M40 68Q60 76 80 68')),
 'ellenbogen':('green',limb('M78 20L74 58L40 86')+circle(74,58,11,'accent')+line('M90 50L98 44M94 62L102 60M86 70L90 78')),
 'finger':('sand',fill('M22 104V62L14 50Q10 42 18 38Q24 36 28 46L32 54V22Q32 14 39 14Q45 14 45 23V44 14Q45 6 52 6Q59 6 59 15V43 18Q59 11 66 12Q72 14 72 22V46 30Q72 24 78 27Q84 31 84 39V72Q82 92 66 104Z')+line('M32 60H82M40 72H80M46 84H78')+accent('M22 96H38')),
 'schulter':('blue',f'<circle cx="60" cy="20" r="12" fill="#e2e8f0" stroke="ink" stroke-width="3"/>'+palt('M42 34Q60 26 78 34L82 92H38Z')+limb('M70 40L34 68')+circle(70,40,11,'accent')+line('M56 44L74 60')),
 'knie':('green',limb('M60 10L62 54L48 88L62 106')+circle(62,54,11,'accent')+palt('M62 106H90Q98 106 98 112H60Z')+line('M76 46L84 40M78 56L86 54')),
 'bauch':('sand',palt('M30 24Q36 14 60 14Q84 14 90 24L96 64Q92 104 60 104T24 64Z')+limb('M32 30L20 80')+limb('M88 30L100 80')+accent('M38 62Q60 54 82 62Q82 96 60 98T38 62Z')+small(60,76,4)),
 'ruecken':('violet',palt('M32 20Q60 8 88 20L92 76Q88 104 60 104T28 76Z')+''.join(rect(54,y,12,8,3,'accent') for y in (30,42,54,66,78))+line('M40 34Q48 40 46 52M80 34Q72 40 74 52')),
 'handgelenk':('blue',limb('M40 16L40 60')+palt('M26 60H56V94Q56 106 41 106Q26 106 26 94Z')+line('M33 74H49M33 84H49M33 94H49')+accent('M24 54H58V66H24Z')+circle(41,60,3,'ink')),
 'knoechel':('green',limb('M62 14L58 66L52 92')+palt('M52 92H86Q96 92 96 100H50Z')+circle(56,88,10,'accent')+line('M70 82L78 76M72 90L80 88')),
 'kiefer':('sand',palt('M30 16Q62 6 90 20Q94 30 92 42Q90 52 78 56L60 58Q44 58 38 48Q32 34 30 16Z')+accent('M36 44Q60 40 88 46L86 58Q60 70 40 60Z')+circle(92,52,5,'ink')+line('M100 40L110 34M100 52H112M100 62L110 68')),
 'augenbraue':('sand',accent('M14 34Q40 12 66 22Q82 28 96 22Q98 34 82 38Q56 44 30 44Q18 44 14 34Z')+arc('M16 66Q46 42 76 66', ' stroke-width="4"')+f'<circle cx="46" cy="70" r="10" fill="#fff"/>'+f'<circle cx="46" cy="70" r="5" fill="#334155"/>'),
 'wimper':('pink',f'<circle cx="58" cy="70" r="26" fill="#fff"/>'+f'<circle cx="58" cy="70" r="12" fill="#334155"/>'+circle(52,62,4,'#fff')+line('M26 48Q58 30 92 46')+line('M34 42L24 30M48 36L42 22M62 34L62 20M78 38L84 24M90 44L100 32')+accent('M58 96Q54 106 60 108')),
 'daumen':('green',palt('M26 104V60L18 48Q14 40 22 36Q28 34 32 44L36 52V22Q36 14 43 14Q49 14 49 23V44 14Q49 6 56 6Q63 6 63 15V43 18Q63 11 70 12Q76 14 76 22V46 30Q76 24 82 27Q88 31 88 39V72Q86 92 70 104Z')+accent('M26 62L18 48Q14 40 22 36Q28 34 32 44L36 52V64Z')+line('M36 74H86M36 86H84')),
 'wirbelsaeule':('violet',''.join(rect(42,y,36,9,4,'#fff') for y in (12,26,40,54,68,82))+line('M60 12V104')+''.join(accent(f'M34 {y+4}H26M86 {y+4}H94') for y in (12,26,40,54,68,82))),
 'rippenbogen':('sand',fill('M60 12Q34 12 28 34Q24 54 34 72Q42 88 60 92Q78 88 86 72Q96 54 92 34Q86 12 60 12Z')+line('M60 18V90')+''.join(arc(f'M60 {y}Q40 {y+4} 34 {y+10}', ' stroke-width="3"') for y in (28,40,52,64))+''.join(arc(f'M60 {y}Q80 {y+4} 86 {y+10}', ' stroke-width="3"') for y in (28,40,52,64))),
 'sehne':('orange',fill('M18 24Q42 24 44 52L48 72H70L74 52Q76 24 100 24V40Q88 42 86 58L80 84Q78 98 62 98H56Q40 98 38 84L32 58Q30 42 18 40Z')+accent('M48 72H70V80H48Z')+line('M24 32H34M86 32H96')+rect(14,18,10,12,2,'#fff')+rect(94,18,10,12,2,'#fff')),
 'trommelfell':('blue',f'<circle cx="62" cy="62" r="34" fill="#fff"/>'+f'<circle cx="62" cy="62" r="24" fill="#fef3c7"/>'+accent('M62 62L74 54')+line('M28 62H18M62 28V18M62 96V106M96 62H106')+arc('M14 36Q22 30 30 36', ' stroke-width="3"')+arc('M14 88Q22 82 30 88', ' stroke-width="3"')),
}

stadt = {
 'rathaus':('sand',rect(14,48,92,56,3)+fill('M10 48 60 18 110 48Z')+accent('M40 32H80V48H40Z')+f'<circle cx="60" cy="38" r="7" fill="#fff"/>'+line('M60 33V38M60 38L64 41')+line('M26 58V96M40 58V96M80 58V96M94 58V96')+fill('M52 80H68V104H52Z')),
 'kirche':('violet',rect(46,26,28,78,2)+fill('M40 26 60 8 80 26Z')+line('M60 8V0M55 3H65')+rect(30,62,16,42,2)+rect(74,62,16,42,2)+accent('M56 40H64V54H56Z')+f'<circle cx="60" cy="70" r="6" fill="#fff"/>'+line('M16 104H104')),
 'bruecke':('slate',fill('M8 54H112V64H8Z')+arc('M18 64Q34 34 50 64')+arc('M50 64Q66 34 82 64')+arc('M82 64Q96 40 106 64')+accent('M14 64H106V70H14Z')+line('M20 70V80M46 70V80M72 70V80M98 70V80')+line('M8 92Q20 86 32 92T56 92T80 92T104 92')),
 'platz':('sand',fill('M12 62H108V102H12Z')+line('M12 74H108M12 88H108M32 62V102M60 62V102M88 62V102')+accent('M48 76H72V88H48Z')+arc('M60 76V64')+line('M26 52V38M94 52V38')+circle(26,32,8,'accent')+circle(94,32,8,'accent')),
 'ampel':('red',rect(50,14,20,52,4)+f'<circle cx="60" cy="26" r="6" fill="#fff"/><circle cx="60" cy="40" r="6" fill="#fff"/><circle cx="60" cy="54" r="6" fill="#fff"/>'+accent('M60 40A6 6 0 0 1 60 52A6 6 0 0 1 60 40')+line('M60 66V104M44 104H76')),
 'fussgaengerzone':('blue',fill('M20 40H100V104H20Z')+line('M28 40V104M92 40V104')+line('M36 96H84', ' stroke-dasharray="7 6"')+f'<circle cx="60" cy="56" r="14" fill="#1d4ed8"/>'+f'<circle cx="60" cy="50" r="3" fill="#fff"/>'+line('M60 53V60M60 60L56 66M60 60L65 65M60 55L55 59M60 55L66 58', ' stroke="#fff" stroke-width="3"')+circle(28,34,5,'accent')+circle(92,34,5,'accent')),
 'u-bahn':('blue',arc('M14 104V54Q14 20 60 20Q106 20 106 54V104')+fill('M28 48H92V92H28Z')+accent('M28 48H92V62H28Z')+f'<circle cx="44" cy="74" r="8" fill="#fff"/><circle cx="76" cy="74" r="8" fill="#fff"/>'+line('M36 92V104M84 92V104')+f'<circle cx="60" cy="34" r="9" fill="#fff"/>'+line('M56 34H64M60 30V38')),
 'stadtteil':('green',fill('M18 62H48V88H18Z')+accent('M14 62 33 46 52 62Z')+fill('M56 56H86V88H56Z')+accent('M52 56 71 40 90 56Z')+fill('M30 88H74V104H30Z')+line('M38 88V104M64 88V104')+line('M18 88H96')),
 'parkhaus':('slate',rect(14,20,92,84,3)+line('M14 46H106M14 72H106')+accent('M30 24H58V42H30Z')+line('M30 30H58')+fill('M62 30H92V42H62Z')+line('M22 50H98M22 76H98')+line('M40 20V104M80 20V104')),
 'museum':('sand',fill('M12 44 60 20 108 44Z')+rect(16,44,88,8,2)+line('M26 52V92M44 52V92M76 52V92M94 52V92')+fill('M12 92H108V102H12Z')+accent('M46 58H74V84H46Z')+line('M52 64H68M52 72H68M52 80H68')),
 'theater':('pink',rect(12,24,96,80,3)+fill('M12 24Q36 54 24 104H12Z M108 24Q84 54 96 104H108Z')+accent('M12 24H108V34H12Z')+f'<circle cx="46" cy="60" r="10" fill="#fff"/><circle cx="74" cy="60" r="10" fill="#fff"/>'+line('M41 58Q46 54 51 58M69 58Q74 54 79 58M42 66Q46 70 50 66M70 66Q74 70 78 66')+line('M20 104H100')),
 'bibliothek':('violet',rect(12,18,96,88,3)+line('M12 48H108M12 76H108')+''.join(rect(x,24,10,22,2,'#fff') for x in (18,30,42,54,66,78,90))+''.join(rect(x,54,10,20,2,'accent') for x in (20,34,48,62,76,90))+''.join(rect(x,82,10,20,2,'#fff') for x in (18,32,46,60,74,88))),
 'supermarkt':('green',rect(12,42,96,62,3)+accent('M12 42H108V54H12Z')+fill('M18 54H102L94 62H26Z')+line('M28 62V104M92 62V104')+f'<circle cx="52" cy="82" r="12" fill="#fff"/>'+line('M52 74V90M44 82H60')+line('M20 104H100')),
 'wochenmarkt':('orange',fill('M14 40H106L96 56H24Z')+line('M24 40L32 56M44 40L48 56M64 40L64 56M84 40L80 56M100 40L96 56')+line('M22 56V104M98 56V104')+accent('M32 72H56V88H32Z')+fill('M64 72H88V88H64Z')+line('M22 96H98')),
 'stadtplan':('sand',fill('M14 30H106V96H14Z')+line('M40 30V96M74 30V96')+accent('M14 56H106V68H14Z')+line('M20 80Q40 74 54 84T94 78', ' stroke-dasharray="6 5"')+f'<circle cx="88" cy="40" r="9" fill="#b91c1c"/>'+line('M88 49V62')),
 'sehenswuerdigkeit':('blue',rect(20,34,80,54,4)+f'<circle cx="44" cy="60" r="12" fill="#fff"/>'+f'<circle cx="44" cy="60" r="6" fill="#334155"/>'+accent('M60 40H96V52H60Z')+rect(26,44,10,6,2,'#fff')+line('M34 34V22H86V34')+fill('M26 96H94V104H26Z')),
 'denkmal':('slate',fill('M34 86H86V104H34Z')+rect(26,96,68,8,2)+fill('M52 40H68V86H52Z')+f'<circle cx="60" cy="32" r="9" fill="#fff"/>'+accent('M44 50 60 40 76 50V56H44Z')+line('M34 86H86M28 104H92')),
 'fussgaenger':('blue',f'<circle cx="58" cy="24" r="9" fill="#fff"/>'+line('M58 33V62M58 62L48 84M58 62L68 82M58 40L44 54M58 40L72 52')+line('M18 96H102', ' stroke-dasharray="10 8"')+line('M18 108H102', ' stroke-dasharray="10 8"')),
 'kreuzung':('slate',fill('M40 12H80V40H108V80H80V108H40V80H12V40H40Z')+accent('M40 40H80V80H40Z')+line('M44 24H76M44 96H76M24 44V76M96 44V76')),
 'hochhaus':('blue',rect(30,14,60,90,3)+''.join(line(f'M38 {y}H82') for y in range(24,100,10))+line('M50 14V104M70 14V104')+accent('M30 14H90V24H30Z')+line('M24 104H96')),
 'stadion':('green',f'<ellipse cx="60" cy="66" rx="46" ry="30" fill="#fff"/>'+f'<ellipse cx="60" cy="66" rx="30" ry="18" fill="accent"/>'+line('M14 66Q60 96 106 66')+line('M20 40V22H40V40M80 40V22H100V40')+accent('M30 22H36V14H42V22H48V14H54V22H60V14H66V22H72V14H78V22H84V14H90V22')),
 'radweg':('red',line('M14 84H106', ' stroke-dasharray="8 7"')+f'<circle cx="36" cy="62" r="13" fill="none"/><circle cx="84" cy="62" r="13" fill="none"/>'+line('M36 62L50 40H66L84 62M50 40L58 62H36M66 40L58 62')+accent('M58 22H86V34H58Z')+line('M20 96H100')),
 'altstadt':('sand',fill('M16 46 38 26 60 46V104H16Z')+accent('M60 54 82 34 104 54V104H60Z')+line('M28 58H48M28 72H48M28 86H48M72 64H92M72 78H92M72 92H92')+fill('M30 90H46V104H30Z')+line('M10 104H110')),
 'polizei':('blue',fill('M14 60H92L104 72V88H14Z')+accent('M30 60H62L70 74H30Z')+f'<circle cx="34" cy="88" r="9" fill="#334155"/><circle cx="84" cy="88" r="9" fill="#334155"/>'+line('M46 60V74M92 72H104')+accent('M40 44H76V54H40Z')+line('M46 44V36M70 44V36')),
 'feuerwehr':('red',fill('M12 62H96L108 74V90H12Z')+accent('M24 62H58V76H24Z')+f'<circle cx="34" cy="90" r="9" fill="#334155"/><circle cx="86" cy="90" r="9" fill="#334155"/>'+line('M62 30L96 40M70 34L100 48M76 40L104 56')+line('M24 100H100')),
}

umwelt = {
 'umwelt':('green',f'<circle cx="56" cy="62" r="34" fill="#dbeafe"/>'+line('M26 50Q56 62 84 44M22 70Q56 78 86 68M56 28V96M34 40Q50 60 36 82')+accent('M84 24Q104 28 100 48Q96 62 78 58Q74 40 84 24Z')+line('M86 32Q92 44 88 54')),
 'recycling':('green',accent('M52 18L68 46H58L50 32 42 46H36Z')+accent('M92 66L76 94 70 80 84 66 76 52 84 48Z')+accent('M28 66L44 94 50 80 36 66 44 52 36 48Z')+line('M60 62L60 74M46 76L56 84M74 76L64 84')),
 'plastik':('blue',fill('M46 22H74V32H46Z')+fill('M42 32H78L86 96Q86 104 78 104H42Q34 104 34 96Z')+accent('M46 56H74V76H46Z')+line('M34 44H86')),
 'plastiktuete':('pink',fill('M28 38H92L84 104H36Z')+arc('M44 38Q44 16 60 16Q76 16 76 38')+line('M46 52V92M60 52V92M74 52V92',' opacity=".5"')),
 'energie':('orange',f'<circle cx="60" cy="46" r="26" fill="#fef3c7"/>'+fill('M58 30 44 56H56L50 74 74 46H60Z')+line('M44 80V92H76V80M60 92V104')+accent('M60 22V14M34 32L28 26M86 32L92 26M30 46H22M90 46H98')),
 'solaranlage':('blue',fill('M8 78 60 58 112 78V104H8Z')+accent('M24 66 60 52 96 66 60 80Z')+line('M42 60V76M60 54V78M78 60V76')+f'<circle cx="98" cy="26" r="12" fill="#fde047"/>'+line('M98 8V2M98 50V44M80 26H74M122 26H116')),
 'windrad':('green',line('M60 104V46')+f'<circle cx="60" cy="44" r="6" fill="accent"/>'+line('M60 44L60 12M60 44L88 60M60 44L32 60')+accent('M54 10H66L60 30Z M86 54 92 64 74 62Z M34 54 28 64 46 62Z')+line('M48 104H72')),
 'klimawandel':('red',f'<circle cx="54" cy="66" r="30" fill="#dbeafe"/>'+line('M28 58Q54 66 80 50M24 76Q54 82 82 74M54 36V96')+rect(88,26,12,52,6,'#fff')+accent('M94 78A10 10 0 1 1 94 98A10 10 0 1 1 94 78')+line('M94 40V72')),
 'treibhausgas':('slate',fill('M14 60H74V104H14Z')+line('M26 60V32H38V60M50 60V24H62V60')+accent('M26 32H38V40H26ZM50 24H62V34H50Z')+arc('M26 28Q14 20 24 12M50 20Q38 12 48 4M62 30Q74 22 64 12')+line('M74 92H104V104H74Z')),
 'luftverschmutzung':('slate',fill('M14 84H44V104H14Z')+fill('M48 70H76V104H48Z')+fill('M80 88H106V104H80Z')+line('M20 92H38M54 80H70M86 96H100')+accent('M24 46Q28 26 48 32Q62 20 76 32Q96 30 96 46Q96 60 76 58H40Q22 60 24 46Z')+line('M30 66Q34 60 40 66M56 66Q60 60 66 66')),
 'abgas':('slate',fill('M18 54H80L92 64V88H18Z')+accent('M30 54H62V68H30Z')+f'<circle cx="36" cy="88" r="8" fill="#334155"/><circle cx="74" cy="88" r="8" fill="#334155"/>'+rect(88,72,20,8,3)+arc('M108 76Q118 70 110 60M108 66Q116 58 106 50')+line('M18 100H100')),
 'wasserverbrauch':('blue',line('M20 34H40V56H20Z')+fill('M40 46H74V58H40Z')+line('M74 52H86V64H74Z')+f'<circle cx="60" cy="84" r="16" fill="#fff"/>'+line('M60 84L52 76M60 84L68 80')+circle(80,72,4,'accent')+circle(80,88,3,'accent')+line('M34 26V18M26 26H42')),
 'nachhaltigkeit':('green',accent('M60 18A42 42 0 1 1 18 60')+line('M60 18L48 30M60 18L72 30')+line('M18 60L6 50M18 60L30 50')+f'<circle cx="60" cy="60" r="22" fill="#dcfce7"/>'+accent('M62 48Q78 50 74 66Q70 78 54 74Q50 58 62 48Z')),
 'oekostrom':('green',rect(24,22,64,70,8)+f'<circle cx="56" cy="54" r="16" fill="#fff"/>'+rect(48,48,5,12,2,'ink')+rect(59,48,5,12,2,'ink')+line('M40 76H72M56 92V104M40 104H72')+accent('M84 26Q98 28 96 42Q94 52 82 48Q80 36 84 26Z')+line('M86 34Q90 40 88 46')),
 'pfand':('blue',fill('M48 20H72V30H48Z')+fill('M44 30H76L82 100H38Z')+f'<circle cx="60" cy="62" r="14" fill="#fff"/>'+arc('M52 62Q60 54 68 62')+line('M60 54V70')+accent('M88 78A10 10 0 1 1 88 98A10 10 0 1 1 88 78')),
 'muelltrennung':('slate',fill('M10 46H40L44 100H6Z')+fill('M45 46H75L79 100H41Z')+fill('M80 46H110L114 100H76Z')+accent('M6 46H44V54H6ZM41 46H79V54H41ZM76 46H114V54H76Z')+line('M20 66H30M55 66H65M90 66H100')),
 'kompost':('sand',fill('M16 80Q30 56 60 60Q92 56 104 80V104H16Z')+line('M20 88Q60 80 100 88M24 96Q60 90 96 96')+accent('M56 58Q54 40 66 30')+accent('M66 30Q80 26 84 38Q74 46 66 38Z')+accent('M60 44Q48 40 44 50Q54 56 62 50Z')),
 'artenschutz':('green',accent('M60 16 96 30V62Q96 92 60 106Q24 92 24 62V30Z')+f'<circle cx="60" cy="58" r="8" fill="#fff"/>'+line('M52 52Q44 34 60 40Q76 34 68 52M52 64Q44 82 60 76Q76 82 68 64')),
 'abholzung':('sand',line('M30 104V84M30 84L18 74M30 84L42 74')+line('M56 104V90M56 90L46 82M56 90L66 82')+accent('M86 26L70 78')+line('M80 40L92 48M74 58L86 66M88 30L100 36')+fill('M16 104H104V110H16Z')),
 'duerre':('orange',fill('M10 74H110V104H10Z')+line('M26 74L18 104M46 74L42 104M66 74L72 104M86 74L80 104M18 88L104 84M14 96L100 100')+f'<circle cx="60" cy="30" r="14" fill="#fde047"/>'+line('M60 8V2M60 58V50M38 30H32M88 30H82M44 14L40 8M76 14L80 8')),
 'ueberschwemmung':('blue',fill('M30 46H76V72H30Z')+accent('M24 46 53 22 82 46Z')+line('M42 58H56V72H42Z')+fill('M8 74Q24 68 40 74T72 74T104 74T112 74V104H8Z')+line('M18 88Q28 82 38 88T58 88T78 88T98 88')),
 'verpackung':('sand',fill('M22 40H98V100H22Z')+accent('M22 40H98V52H22ZM56 40H64V100H56Z')+line('M22 66H98')+rect(70,74,20,14,2,'#fff')+line('M74 79H86M74 84H82')),
 'mehrweg':('green',fill('M46 28H74V38H46Z')+fill('M42 38H78L84 100H36Z')+accent('M48 58H72V76H48Z')+arc('M88 44A14 14 0 0 1 88 70')+line('M88 70L82 64M88 70L94 64')),
 'emission':('slate',fill('M40 44H80V104H40Z')+accent('M40 44H80V54H40Z')+line('M40 70H80M40 86H80')+arc('M56 40Q44 30 54 20M70 40Q82 30 72 20')+f'<circle cx="98" cy="66" r="14" fill="#fff"/>'+line('M98 66L104 58')),
 'tierschutz':('red',accent('M60 100Q22 76 22 50Q22 30 40 30Q52 30 60 44Q68 30 80 30Q98 30 98 50Q98 76 60 100Z')+f'<circle cx="60" cy="62" r="10" fill="#fff"/>'+f'<circle cx="46" cy="50" r="5" fill="#fff"/><circle cx="74" cy="50" r="5" fill="#fff"/><circle cx="54" cy="44" r="4" fill="#fff"/><circle cx="66" cy="44" r="4" fill="#fff"/>'),
}

medien = {
 'medien':('blue',rect(10,20,66,46,4)+f'<circle cx="43" cy="43" r="9" fill="#fff"/>'+line('M43 43L49 37')+fill('M20 78H70V104H20Z')+line('M26 86H64M26 94H56')+fill('M80 60H108V84H80Z')+line('M84 68H104M84 76H96')+arc('M88 56Q94 44 100 56')),
 'fernseher':('slate',rect(12,24,96,60,5)+accent('M20 32H100V76H20Z')+line('M46 84V96M74 84V96')+fill('M26 96H94V104H26Z')+f'<circle cx="60" cy="54" r="10" fill="#fff"/>'),
 'sendung':('violet',rect(10,26,72,52,4)+accent('M18 34H74V70H18Z')+line('M18 46H74M36 34V70')+arc('M88 38Q98 52 88 66M98 30Q112 52 98 74')+fill('M22 84H68V92H22Z')+line('M22 100H52')),
 'zeitung':('sand',fill('M12 30H108V96H12Z')+accent('M12 30H108V44H12Z')+line('M20 52H62M20 62H62M20 72H62M20 82H48M70 52H100M70 62H100M70 72H100M70 82H100')+line('M66 48V92')),
 'zeitschrift':('pink',fill('M18 18H102V104H18Z')+accent('M26 26H94V62H26Z')+line('M32 72H88M32 82H88M32 92H70')+f'<circle cx="60" cy="44" r="10" fill="#fff"/>'),
 'radio':('orange',rect(12,42,96,54,5)+f'<circle cx="40" cy="68" r="14" fill="#fff"/>'+line('M40 68L48 60')+accent('M62 58H98V70H62Z')+line('M66 78H98M66 86H86')+line('M92 42L104 16')+circle(104,14,3,'ink')),
 'podcast':('violet',fill('M52 22Q68 22 68 40V58Q68 76 52 76Q36 76 36 58V40Q36 22 52 22Z')+accent('M36 50Q30 50 30 58Q30 76 46 80V92H36M58 92H74')+line('M46 34H58M46 44H58M46 54H58')+line('M78 30Q90 48 78 66M88 22Q106 48 88 74')),
 'werbung':('red',fill('M18 48H52L92 26V94L52 72H18Z')+accent('M18 48H30V72H18Z')+line('M92 26V94M64 44V76')+arc('M100 44Q108 60 100 76')),
 'anzeige':('sand',fill('M14 20H106V100H14Z')+line('M22 32H56M22 42H56M22 52H44')+accent('M62 30H98V76H62Z')+line('M68 40H92M68 50H92M68 60H84')+line('M22 66H56M22 76H56M22 86H98')),
 'abonnement':('blue',rect(16,34,74,52,5)+accent('M16 34H90V46H16Z')+line('M24 56H56M24 66H48M24 76H40')+arc('M94 44A16 16 0 1 1 94 76')+line('M94 76L88 70M94 76L100 70')),
 'profil':('violet',f'<circle cx="52" cy="40" r="18" fill="accent"/>'+fill('M20 96Q20 66 52 66Q84 66 84 96Z')+f'<circle cx="92" cy="82" r="14" fill="#fff"/>'+line('M92 74V90M84 82H100')),
 'kommentar':('blue',fill('M14 26H84V68H44L28 82V68H14Z')+accent('M84 62H108V92H98L92 100V92H84Z')+line('M24 38H74M24 48H64M90 72H102M90 80H98')),
 'meinung':('sand',f'<circle cx="44" cy="54" r="24" fill="#fff"/>'+f'<circle cx="36" cy="50" r="3" fill="#334155"/><circle cx="52" cy="50" r="3" fill="#334155"/>'+line('M34 64Q44 70 54 64')+fill('M74 30H110V60H92L84 70V60H74Z')+accent('M82 40H102V46H82ZM82 52H96V58H82Z')),
 'datenschutz':('slate',fill('M26 20H80L94 34V100H26Z')+line('M80 20V34H94M36 46H74M36 56H74M36 66H60')+accent('M62 64A14 14 0 0 1 90 64V74H62Z')+fill('M56 74H96V100H56Z')+f'<circle cx="76" cy="86" r="5" fill="#fff"/>'),
 'urheberrecht':('violet',f'<circle cx="60" cy="52" r="30" fill="#fff"/>'+f'<circle cx="60" cy="52" r="20" fill="none"/>'+accent('M68 44Q60 36 52 44Q46 52 52 60Q60 68 68 60')+line('M28 100H92')),
 'serie':('pink',rect(14,26,72,46,4)+accent('M22 34H78V64H22Z')+f'<circle cx="50" cy="49" r="8" fill="#fff"/>'+line('M14 80H86M14 90H86M14 100H66')+line('M92 34H106V100H92')),
 'film':('slate',rect(14,34,92,66,3)+accent('M14 34H106V50H14Z')+line('M28 34L38 50M48 34L58 50M68 34L78 50M88 34L98 50')+line('M40 60L62 74 40 88Z')+line('M14 26L92 14')),
 'schlagzeile':('sand',fill('M12 22H108V100H12Z')+accent('M20 30H100V56H20Z')+line('M26 40H94M26 48H80')+line('M20 66H60M20 74H60M20 82H52M20 90H44M68 66H100M68 74H100M68 82H100M68 90H88')),
 'reporter':('blue',f'<circle cx="44" cy="28" r="10" fill="#fff"/>'+fill('M30 40H58V74H30Z')+line('M30 74V104M58 74V104')+fill('M62 46H82V56H62Z')+f'<circle cx="76" cy="62" r="8" fill="accent"/>'+line('M76 70V80M62 46V56')+accent('M62 44H84V48H62Z')),
 'interview':('pink',f'<circle cx="30" cy="34" r="11" fill="#fff"/>'+line('M30 45V72M30 72L22 96M30 72L38 96M30 52L18 62M30 52L42 62')+f'<circle cx="90" cy="34" r="11" fill="#fff"/>'+line('M90 45V72M90 72L82 96M90 72L98 96M90 52L78 62M90 52L102 62')+fill('M54 46H66V70H54Z')+accent('M50 44H70V50H50Z')+arc('M60 70Q56 82 64 88')),
 'verlag':('orange',fill('M20 40H68V100H20Z')+accent('M20 40H68V50H20Z')+line('M20 60H68M20 70H68M20 80H68')+fill('M74 54H104V100H74Z')+line('M80 64H98M80 72H98M80 80H90')+line('M20 32H68')),
 'presse':('slate',fill('M18 34H80V96H18Z')+fill('M26 26H88V88H26Z')+accent('M34 34H96V96H34Z')+line('M42 44H88M42 54H88M42 64H72M42 74H88M42 84H64')),
 'mediathek':('violet',rect(10,22,46,34,3)+rect(64,22,46,34,3)+rect(10,62,46,34,3)+rect(64,62,46,34,3)+accent('M26 32L42 39 26 46Z M80 32L96 39 80 46Z M26 72L42 79 26 86Z M80 72L96 79 80 86Z')),
 'suchmaschine':('blue',rect(10,30,100,18,9)+f'<circle cx="28" cy="39" r="4" fill="accent"/>'+line('M42 39H92')+f'<circle cx="72" cy="76" r="20" fill="#fff"/>'+line('M86 90L102 104')+line('M60 62H84')),
 'streamingdienst':('red',f'<circle cx="52" cy="58" r="30" fill="accent"/>'+'<path d="M44 44L68 58 44 72Z" fill="#fff"/>'+arc('M88 34Q102 58 88 82')+arc('M100 24Q120 58 100 92')),
}

if __name__ == '__main__':
    DEST.mkdir(parents=True, exist_ok=True)
    write('kleidung', clothes)
    write('natur', nature)
    write('tiere', animals)
    write('haushalt', haushalt)
    write('koerper', koerper)
    write('stadt', stadt)
    write('umwelt', umwelt)
    write('medien', medien)
