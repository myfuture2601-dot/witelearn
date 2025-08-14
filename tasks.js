// База задач (микро-банк): часть — вариант из демо пользователя
// Поля: id, topic, type: 'mc' | 'input', question, choices?, answer, solution
const TASKS = [
  {id:1, topic:'logic', type:'mc',
   question:'Какие типы временных факторов моделей существуют?',
   choices:['абстрактные и материальные','статические и динамические','абстрактные и физические','математические и экономические'],
   answer: 'статические и динамические',
   solution:'В моделировании по времени различают статические (не меняются во времени) и динамические (меняются).'},
  {id:3, topic:'systems', type:'mc',
   question:'Какую наименьшую систему счисления могут представлять числа 13A, 4B7, 12, 100?',
   choices:['13','10','12','2'],
   answer:'12',
   solution:'Цифры A=10, B=11 → основание должно быть больше 11, минимум 12.'},
  {id:4, topic:'python', type:'input',
   question:'Результат: print(12**2**0 + 19//4 - 3%8)',
   answer:'13',
   solution:'2**0=1 → 12**1=12; 19//4=4; 3%8=3 → 12+4-3=13.'},
  {id:5, topic:'excel', type:'mc',
   question:'Найдите верное утверждение о данных.',
   choices:['1024 МБ = 1 КБ','1048576 ГБ = 1 ТБ','1048576 ТБ = 1 ЭБ','1024 ЭБ = 1 ЙБ'],
   answer:'1048576 ТБ = 1 ЭБ',
   solution:'1 ЭБ = 1024 ПБ = 1048576 ТБ.'},
  {id:6, topic:'python', type:'input',
   question:'Что выведет: s="mening_epochta@mail.com"; print(s[:s.index("_")])',
   answer:'mening',
   solution:'Срез от начала до символа "_" (не включая его).'},
  {id:7, topic:'algorithms', type:'mc',
   question:'Свойства алгоритма: выбери правильные.',
   choices:['Определенность, Последовательность','Дискретность, Совершенство','Определенность, Безопасность','Массовость, Дискретность'],
   answer:'Массовость, Дискретность',
   solution:'Классические свойства: дискретность, определённость, результативность, массовость.'},
  {id:8, topic:'python', type:'mc',
   question:'Чему равно: x=2; print(type(x) == "int")?',
   choices:['True','False'],
   answer:'False',
   solution:'type(x) возвращает объект <class \'int\'>, а не строку "int".'},
  {id:9, topic:'logic', type:'mc',
   question:'Выражения логической алгебры — что верно?',
   choices:['0→1 = 1','1 ∧ 0 = 0','1 + 1 = 0','0 ∨ 0 = 1'],
   answer:'1 ∧ 0 = 0',
   solution:'Импликация 0→1 истина; но в одном варианте обычно выбирают одно — возьми И: 1∧0=0.'},
  {id:10, topic:'systems', type:'input',
   question:'Преобразуй 1100101₂ в десятичную систему.',
   answer:'101',
   solution:'64+32+4+1 = 101.'},
  {id:11, topic:'math', type:'input',
   question:'Скорость 512 Мбит/с, время 2 мин. Сколько ГБ передано?',
   answer:'7.5',
   solution:'512×120=61440 Мбит = 7680 МБ = 7.5 ГБ.'},
  {id:12, topic:'python', type:'mc',
   question:'С какими парами типов допустимо умножение в Python?',
   choices:['int*int; list*int; int*str','int*int; str*str','list*str; int*list','str*str; list*list'],
   answer:'int*int; list*int; int*str',
   solution:'Разрешены: int*int; list*int (повтор списка); int*str (повтор строки). str*str, list*str и int*list — ошибки.'},
  {id:13, topic:'excel', type:'mc',
   question:'Диапазон D5 охватывает сколько ячеек?',
   choices:['1','3','4','8'],
   answer:'1',
   solution:'D5 — это одна ячейка.'},
  {id:14, topic:'algorithms', type:'input',
   question:'Чему равно: s=0,x=0; for i in range(3,15,3): s+=i; x+=1; print(s-x)',
   answer:'26',
   solution:'Сумма 3+6+9+12=30; итераций 4 → 30-4=26.'},
  {id:15, topic:'logic', type:'mc',
   question:'Сколько строк в таблице истинности для 3 переменных?',
   choices:['8','6','11','16'],
   answer:'8',
   solution:'2^n → 2^3 = 8.'},
  {id:16, topic:'python', type:'input',
   question:'Что выведет: s="Informatika"[:-1:2]',
   answer:'Ifrai',
   solution:'Берём каждый 2-й символ до последнего: I f r a i.'},
  {id:17, topic:'excel', type:'mc',
   question:'Что означает IDE?',
   choices:['Integral Development Environment','Integral Development Entertainment','Integrated Development Entertainment','Integrated Development Environment'],
   answer:'Integrated Development Environment',
   solution:'Среда интегрированной разработки.'},
  {id:18, topic:'python', type:'input',
   question:'Результат: a=13;b=2; print(a << 2 + 3 >> b)',
   answer:'104',
   solution:'2+3=5; 13<<5=416; 416>>2=104.'},
  {id:19, topic:'excel', type:'mc',
   question:'Официальный сайт Python:',
   choices:['http://www.python.net','http://www.python.com','http://www.python.dev','http://www.python.org'],
   answer:'http://www.python.org',
   solution:'Это официальный домен языка Python.'},
  {id:20, topic:'systems', type:'input',
   question:'Площадь квадрата со стороной 206 см в шестнадцатеричной системе (запиши HEX без суффиксов).',
   answer:'A5C4',
   solution:'206^2 = 42436₁₀ = A5C4₁₆.'},
  {id:21, topic:'python', type:'input',
   question:'Что выведет: words=[\'Informatika\',\'qiziq\',\'fan\']; print(\'@\'.join(words))',
   answer:'Informatika@qiziq@fan',
   solution:'Метод join объединяет строки через разделитель.'},
  {id:22, topic:'math', type:'input',
   question:'Натуральные a < 11, чтобы код вывел Yes (укажи через запятую по возрастанию).',
   answer:'5,7',
   solution:'Условия: a<11; 6/a — не целое; a — простое → подходят 5 и 7.'},
  {id:23, topic:'systems', type:'input',
   question:'Преобразуй 310023120110₄ в шестнадцатеричную. (HEX, без пробелов)',
   answer:'D0B614',
   solution:'Группировка по 2 цифры в основании 4 → пары: 31 00 23 12 01 10 → HEX: D 0 B 6 1 4.'},
  {id:24, topic:'python', type:'input',
   question:'Что выведет: s=10-8*22//3; print(~s)',
   answer:'47',
   solution:'s = 10 - (176//3)=10-58=-48; ~(-48)=47.'},
  {id:25, topic:'math', type:'input',
   question:'Сколько бит нужно для алфавита из 64 символов?',
   answer:'6',
   solution:'2^6=64 → требуется 6 бит.'},
  {id:26, topic:'algorithms', type:'input',
   question:'f(x): if x<=3:return x; else f(x-1)+3*f(x-2); найдите f(7)',
   answer:'99',
   solution:'f1=1,f2=2,f3=3,f4=9,f5=18,f6=45,f7=99.'},
  {id:27, topic:'python', type:'input',
   question:'Ключевое слово для объявления функции в Python:',
   answer:'def',
   solution:'Определение функции — def имя(...):'},
  {id:28, topic:'excel', type:'mc',
   question:'Формула Excel: =ЕСЛИ(2-3; 11112; выражение) вернёт:',
   choices:['ложь','0','11112','ошибка'],
   answer:'11112',
   solution:'В Excel любое ненулевое — истина, значит берётся 1-й аргумент ИСТИНА-ветки.'},
  {id:29, topic:'logic', type:'mc',
   question:'Если A=Ложь, B=Истина, C=Истина, значение (A ∧ B) ∨ (¬(A ∧ C) ∧ (¬B ∧ A))?',
   choices:['Истина','Ложь'],
   answer:'Ложь',
   solution:'A∧B=0; ¬(A∧C)=1, но (¬B∧A)=0, значит вся правая часть 0; 0∨0=0.'},
  {id:30, topic:'systems', type:'input',
   question:'Запиши 10,625₁₀ в двоичной системе.',
   answer:'1010.101',
   solution:'10=1010; 0.625=0.101 → 1010.101.'},
];

// Генератор дополнительных задач для расширения банка
function generateAdditionalTasks() {
  const additionalTasks = [];
  let nextId = TASKS.length + 1;

  // Системы счисления (дополнительные 20)
  const systemsTasks = [
    {question: 'Переведи 101101₂ в восьмеричную систему.', answer: '55', solution: '101101₂ = 45₁₀ = 55₈'},
    {question: 'Число 2A7₁₆ в двоичной системе:', answer: '1010100111', solution: '2A7₁₆ = 679₁₀ = 1010100111₂'},
    {question: 'Сколько цифр в числе 1000000₃?', answer: '7', solution: '1000000₃ = 729₁₀, в троичной 7 цифр'},
    {question: 'Максимальное 4-значное число в системе с основанием 5:', answer: '4444', solution: '4444₅ = 624₁₀'},
    {question: 'Переведи 0.375₁₀ в двоичную систему.', answer: '0.011', solution: '0.375 = 0.25 + 0.125 = 0.011₂'},
    {question: 'Число 111111₂ в шестнадцатеричной системе:', answer: '3F', solution: '111111₂ = 63₁₀ = 3F₁₆'},
    {question: 'Основание системы, где 20ₓ = 16₁₀:', answer: '8', solution: '20₈ = 2×8 + 0 = 16₁₀'},
    {question: 'Переведи 256₁₀ в систему с основанием 4.', answer: '10000', solution: '256 = 4⁴ = 10000₄'},
    {question: 'Число 123₄ в десятичной системе:', answer: '27', solution: '123₄ = 1×16 + 2×4 + 3 = 27₁₀'},
    {question: 'Сколько единиц в двоичном представлении числа 255?', answer: '8', solution: '255₁₀ = 11111111₂, 8 единиц'},
    {question: 'Переведи 0.5₁₀ в троичную систему.', answer: '0.111...', solution: '0.5 = 0.111...₃ (бесконечная дробь)'},
    {question: 'Число 1000₈ в двоичной системе:', answer: '1000000000', solution: '1000₈ = 512₁₀ = 1000000000₂'},
    {question: 'Максимальное 3-значное число в системе с основанием 6:', answer: '555', solution: '555₆ = 215₁₀'},
    {question: 'Переведи 15₁₀ в систему с основанием 12.', answer: '13', solution: '15₁₀ = 13₁₂'},
    {question: 'Число 10101₂ в восьмеричной системе:', answer: '25', solution: '10101₂ = 21₁₀ = 25₈'},
    {question: 'Сколько цифр в числе 1000000₂?', answer: '7', solution: '1000000₂ = 64₁₀, в двоичной 7 цифр'},
    {question: 'Переведи 0.125₁₀ в двоичную систему.', answer: '0.001', solution: '0.125 = 2⁻³ = 0.001₂'},
    {question: 'Число 777₈ в шестнадцатеричной системе:', answer: '1FF', solution: '777₈ = 511₁₀ = 1FF₁₆'},
    {question: 'Основание системы, где 100ₓ = 25₁₀:', answer: '5', solution: '100₅ = 1×25 + 0×5 + 0 = 25₁₀'},
    {question: 'Переведи 1024₁₀ в систему с основанием 8.', answer: '2000', solution: '1024 = 8⁴ = 2000₈'}
  ];

  systemsTasks.forEach((task, index) => {
    additionalTasks.push({
      id: nextId++,
      topic: 'systems',
      type: 'input',
      question: task.question,
      answer: task.answer,
      solution: task.solution
    });
  });

  // Булева логика (дополнительные 20)
  const logicTasks = [
    {question: 'Таблица истинности для 4 переменных содержит строк:', answer: '16', solution: '2⁴ = 16 строк'},
    {question: 'Выражение A ∧ (¬A ∨ B) упрощается до:', answer: 'A∧B', solution: 'A ∧ (¬A ∨ B) = A ∧ B'},
    {question: 'Логическое выражение A → B эквивалентно:', answer: '¬A∨B', solution: 'Импликация A→B = ¬A∨B'},
    {question: 'Сколько различных логических функций от 2 переменных?', answer: '16', solution: '2^(2²) = 2⁴ = 16'},
    {question: 'Выражение ¬(A ∨ B) по закону де Моргана:', answer: '¬A∧¬B', solution: '¬(A∨B) = ¬A∧¬B'},
    {question: 'Логическое выражение A ⊕ B (XOR) равно:', answer: '(A∨B)∧¬(A∧B)', solution: 'XOR = (A∨B)∧¬(A∧B)'},
    {question: 'Таблица истинности для A ∧ ¬B содержит строк:', answer: '4', solution: '2² = 4 строки'},
    {question: 'Выражение (A ∧ B) ∨ (A ∧ ¬B) упрощается до:', answer: 'A', solution: 'A∧B ∨ A∧¬B = A∧(B∨¬B) = A'},
    {question: 'Логическое выражение A ↔ B эквивалентно:', answer: '(A→B)∧(B→A)', solution: 'Эквивалентность A↔B = (A→B)∧(B→A)'},
    {question: 'Выражение ¬(A ∧ B) по закону де Моргана:', answer: '¬A∨¬B', solution: '¬(A∧B) = ¬A∨¬B'},
    {question: 'Сколько различных логических функций от 1 переменной?', answer: '4', solution: '2^(2¹) = 2² = 4'},
    {question: 'Выражение A ∨ (¬A ∧ B) упрощается до:', answer: 'A∨B', solution: 'A ∨ (¬A∧B) = A∨B'},
    {question: 'Логическое выражение A ↓ B (NOR) равно:', answer: '¬(A∨B)', solution: 'NOR = ¬(A∨B)'},
    {question: 'Таблица истинности для A ∨ B содержит строк:', answer: '4', solution: '2² = 4 строки'},
    {question: 'Выражение (A ∨ B) ∧ (¬A ∨ B) упрощается до:', answer: 'B', solution: '(A∨B)∧(¬A∨B) = B'},
    {question: 'Логическое выражение A | B (NAND) равно:', answer: '¬(A∧B)', solution: 'NAND = ¬(A∧B)'},
    {question: 'Выражение A ∧ (A ∨ B) упрощается до:', answer: 'A', solution: 'A∧(A∨B) = A'},
    {question: 'Сколько различных логических функций от 3 переменных?', answer: '256', solution: '2^(2³) = 2⁸ = 256'},
    {question: 'Выражение ¬(A → B) эквивалентно:', answer: 'A∧¬B', solution: '¬(A→B) = A∧¬B'},
    {question: 'Логическое выражение A ∧ B ∧ ¬C содержит строк в таблице истинности:', answer: '8', solution: '2³ = 8 строк'}
  ];

  logicTasks.forEach((task, index) => {
    additionalTasks.push({
      id: nextId++,
      topic: 'logic',
      type: 'input',
      question: task.question,
      answer: task.answer,
      solution: task.solution
    });
  });

  // Математика (дополнительные 20)
  const mathTasks = [
    {question: 'Сколько делителей у числа 24?', answer: '8', solution: '24 = 2³×3¹, делителей: (3+1)×(1+1) = 8'},
    {question: 'Сумма первых 10 натуральных чисел:', answer: '55', solution: '1+2+...+10 = 10×11/2 = 55'},
    {question: 'Сколько простых чисел от 1 до 20?', answer: '8', solution: '2,3,5,7,11,13,17,19 - 8 чисел'},
    {question: 'НОД чисел 48 и 36:', answer: '12', solution: '48 = 2⁴×3, 36 = 2²×3², НОД = 2²×3 = 12'},
    {question: 'Сколько способов выбрать 2 предмета из 5?', answer: '10', solution: 'C(5,2) = 5!/(2!×3!) = 10'},
    {question: 'Площадь круга радиусом 7 см (π≈3.14):', answer: '153.86', solution: 'S = πr² = 3.14×49 = 153.86'},
    {question: 'Сколько трёхзначных чисел делятся на 7?', answer: '128', solution: 'От 105 до 994, (994-105)/7 + 1 = 128'},
    {question: 'Сумма углов в пятиугольнике (в градусах):', answer: '540', solution: '180°×(5-2) = 540°'},
    {question: 'Сколько нулей в конце числа 100!?', answer: '24', solution: 'Количество множителей 5 и 2'},
    {question: 'Периметр квадрата площадью 64 см²:', answer: '32', solution: 'Сторона = √64 = 8, P = 4×8 = 32'},
    {question: 'Сколько различных перестановок букв в слове "МАМА"?', answer: '6', solution: '4!/(2!×2!) = 24/4 = 6'},
    {question: 'Объём куба с диагональю грани 6√2 см:', answer: '216', solution: 'Сторона = 6, V = 6³ = 216'},
    {question: 'Сколько двузначных чисел делятся на 3 и 5?', answer: '6', solution: '15,30,45,60,75,90 - 6 чисел'},
    {question: 'Сумма бесконечной геометрической прогрессии 1+1/2+1/4+...:', answer: '2', solution: 'S = a₁/(1-q) = 1/(1-1/2) = 2'},
    {question: 'Сколько способов разложить 8 монет по 3 карманам?', answer: '45', solution: 'C(8+3-1,3-1) = C(10,2) = 45'},
    {question: 'Площадь треугольника со сторонами 5,12,13:', answer: '30', solution: '5²+12²=13², S = 5×12/2 = 30'},
    {question: 'Сколько нулей в двоичном представлении числа 1000?', answer: '3', solution: '1000 = 1111101000₂, 3 нуля'},
    {question: 'Сумма углов в n-угольнике (формула):', answer: '180(n-2)', solution: '180°×(n-2) градусов'},
    {question: 'Сколько различных делителей у числа 100?', answer: '9', solution: '100 = 2²×5², делителей: (2+1)×(2+1) = 9'},
    {question: 'Периметр прямоугольника 5×12 см:', answer: '34', solution: 'P = 2×(5+12) = 2×17 = 34'}
  ];

  mathTasks.forEach((task, index) => {
    additionalTasks.push({
      id: nextId++,
      topic: 'math',
      type: 'input',
      question: task.question,
      answer: task.answer,
      solution: task.solution
    });
  });

  // Алгоритмы (дополнительные 15)
  const algorithmTasks = [
    {question: 'Сложность алгоритма сортировки пузырьком:', answer: 'O(n²)', solution: 'В худшем случае O(n²) сравнений'},
    {question: 'Сколько сравнений для поиска в отсортированном массиве из 1000 элементов (бинарный поиск)?', answer: '10', solution: 'log₂(1000) ≈ 10 сравнений'},
    {question: 'Сложность алгоритма быстрой сортировки в среднем:', answer: 'O(n log n)', solution: 'В среднем случае O(n log n)'},
    {question: 'Сколько итераций в цикле for(i=1; i<=n; i*=2)?', answer: 'log₂(n)+1', solution: 'Логарифм по основанию 2 от n плюс 1'},
    {question: 'Сложность алгоритма линейного поиска:', answer: 'O(n)', solution: 'В худшем случае проверяем все n элементов'},
    {question: 'Сколько операций для нахождения максимума в массиве из n элементов?', answer: 'n-1', solution: 'Нужно n-1 сравнение'},
    {question: 'Сложность алгоритма сортировки слиянием:', answer: 'O(n log n)', solution: 'Всегда O(n log n) независимо от данных'},
    {question: 'Сколько перестановок для сортировки массива из 5 элементов?', answer: '120', solution: '5! = 120 перестановок'},
    {question: 'Сложность алгоритма поиска в хеш-таблице в среднем:', answer: 'O(1)', solution: 'В среднем случае O(1)'},
    {question: 'Сколько сравнений для сортировки 3 элементов?', answer: '3', solution: 'Минимум 3 сравнения для 3 элементов'},
    {question: 'Сложность алгоритма сортировки вставками в худшем случае:', answer: 'O(n²)', solution: 'В худшем случае O(n²) сравнений'},
    {question: 'Сколько итераций в цикле while(n>0) { n/=2; }?', answer: 'log₂(n)+1', solution: 'Логарифм по основанию 2 от n плюс 1'},
    {question: 'Сложность алгоритма поиска в неотсортированном массиве:', answer: 'O(n)', solution: 'В худшем случае проверяем все элементы'},
    {question: 'Сколько операций для копирования массива из n элементов?', answer: 'n', solution: 'Нужно n операций присваивания'},
    {question: 'Сложность алгоритма сортировки выбором:', answer: 'O(n²)', solution: 'Всегда O(n²) независимо от данных'}
  ];

  algorithmTasks.forEach((task, index) => {
    additionalTasks.push({
      id: nextId++,
      topic: 'algorithms',
      type: 'input',
      question: task.question,
      answer: task.answer,
      solution: task.solution
    });
  });

  // Python (дополнительные 15)
  const pythonTasks = [
    {question: 'Что выведет: print([1,2,3] + [4,5])', answer: '[1,2,3,4,5]', solution: 'Оператор + объединяет списки'},
    {question: 'Результат: print(2**3**2)', answer: '512', solution: '3**2=9, 2**9=512 (справа налево)'},
    {question: 'Что выведет: print(len("Hello"*3))', answer: '15', solution: '"Hello"*3 = "HelloHelloHello", длина 15'},
    {question: 'Результат: print(7//2 + 7%2)', answer: '4', solution: '7//2=3, 7%2=1, 3+1=4'},
    {question: 'Что выведет: print(sorted([3,1,4,1,5]))', answer: '[1,1,3,4,5]', solution: 'sorted() сортирует список'},
    {question: 'Результат: print(True + False + True)', answer: '2', solution: 'True=1, False=0, 1+0+1=2'},
    {question: 'Что выведет: print("abc".upper())', answer: 'ABC', solution: 'upper() переводит в верхний регистр'},
    {question: 'Результат: print(10 & 6)', answer: '2', solution: '10=1010₂, 6=0110₂, 1010&0110=0010₂=2'},
    {question: 'Что выведет: print([x for x in range(5) if x%2==0])', answer: '[0,2,4]', solution: 'Список чётных чисел от 0 до 4'},
    {question: 'Результат: print(ord("A") - ord("a"))', answer: '-32', solution: 'ord("A")=65, ord("a")=97, 65-97=-32'},
    {question: 'Что выведет: print("hello".replace("l","x",1))', answer: 'hexlo', solution: 'replace("l","x",1) заменяет только первое "l"'},
    {question: 'Результат: print(3 * "ab" + "c")', answer: 'abababc', solution: '3*"ab"="ababab", +"c"="abababc"'},
    {question: 'Что выведет: print(len(set([1,2,2,3,3,3])))', answer: '3', solution: 'set() убирает дубликаты, остаётся 3 элемента'},
    {question: 'Результат: print(10 | 5)', answer: '15', solution: '10=1010₂, 5=0101₂, 1010|0101=1111₂=15'},
    {question: 'Что выведет: print("python"[::-1])', answer: 'nohtyp', solution: '[::-1] разворачивает строку'}
  ];

  pythonTasks.forEach((task, index) => {
    additionalTasks.push({
      id: nextId++,
      topic: 'python',
      type: 'input',
      question: task.question,
      answer: task.answer,
      solution: task.solution
    });
  });

  // Excel/ИТ (дополнительные 10)
  const excelTasks = [
    {question: 'Формула Excel: =СУММ(A1:A10) считает:', answer: 'сумму', solution: 'СУММ() считает сумму диапазона'},
    {question: 'Расширение файла Excel 2007+:', answer: 'xlsx', solution: 'Современный формат Excel - .xlsx'},
    {question: 'Формула Excel: =СРЗНАЧ(B1:B20) считает:', answer: 'среднее', solution: 'СРЗНАЧ() считает среднее арифметическое'},
    {question: 'Максимальное количество строк в Excel 2007+:', answer: '1048576', solution: '2²⁰ = 1,048,576 строк'},
    {question: 'Формула Excel: =СЧЁТ(A:A) считает:', answer: 'количество', solution: 'СЧЁТ() считает количество непустых ячеек'},
    {question: 'Клавиша для создания новой строки в ячейке Excel:', answer: 'Alt+Enter', solution: 'Alt+Enter создаёт новую строку в ячейке'},
    {question: 'Формула Excel: =МАКС(C1:C100) находит:', answer: 'максимум', solution: 'МАКС() находит максимальное значение'},
    {question: 'Расширение файла Excel 97-2003:', answer: 'xls', solution: 'Старый формат Excel - .xls'},
    {question: 'Формула Excel: =МИН(D1:D50) находит:', answer: 'минимум', solution: 'МИН() находит минимальное значение'},
    {question: 'Максимальное количество столбцов в Excel 2007+:', answer: '16384', solution: '2¹⁴ = 16,384 столбца'}
  ];

  excelTasks.forEach((task, index) => {
    additionalTasks.push({
      id: nextId++,
      topic: 'excel',
      type: 'input',
      question: task.question,
      answer: task.answer,
      solution: task.solution
    });
  });

  // Логические задачи (дополнительные 10)
  const wordTasks = [
    {question: 'У Маши 3 брата и 2 сестры. Сколько всего детей в семье?', answer: '6', solution: '3 брата + 2 сестры + Маша = 6 детей'},
    {question: 'Часы показывают 3:15. Через сколько минут будет 4:00?', answer: '45', solution: '4:00 - 3:15 = 45 минут'},
    {question: 'В корзине 5 яблок и 3 груши. Сколько фруктов останется после съедания 2 яблок?', answer: '6', solution: '5+3-2 = 6 фруктов'},
    {question: 'Автобус едет со скоростью 60 км/ч. За 2 часа он проедет:', answer: '120', solution: '60 × 2 = 120 км'},
    {question: 'У Пети 10 конфет, у Васи в 2 раза больше. Сколько конфет у Васи?', answer: '20', solution: '10 × 2 = 20 конфет'},
    {question: 'В классе 25 учеников. 60% - девочки. Сколько мальчиков?', answer: '10', solution: '25 × 0.4 = 10 мальчиков'},
    {question: 'Поезд длиной 200 м проезжает мост за 30 секунд со скоростью 72 км/ч. Длина моста:', answer: '400', solution: '72 км/ч = 20 м/с, 30×20-200 = 400 м'},
    {question: 'Сколько двузначных чисел делятся на 7?', answer: '13', solution: 'От 14 до 98, (98-14)/7 + 1 = 13'},
    {question: 'В коробке 12 карандашей. 1/3 красные, остальные синие. Сколько синих?', answer: '8', solution: '12 - 12/3 = 12 - 4 = 8'},
    {question: 'Автомобиль проехал 180 км за 3 часа. Средняя скорость:', answer: '60', solution: '180 ÷ 3 = 60 км/ч'}
  ];

  wordTasks.forEach((task, index) => {
    additionalTasks.push({
      id: nextId++,
      topic: 'word',
      type: 'input',
      question: task.question,
      answer: task.answer,
      solution: task.solution
    });
  });

  return additionalTasks;
}

// Добавляем сгенерированные задачи к основному массиву
const additionalTasks = generateAdditionalTasks();
TASKS.push(...additionalTasks);

// Обновляем счётчик задач на главной странице
if (typeof window !== 'undefined' && document.getElementById('total-q')) {
  document.getElementById('total-q').textContent = TASKS.length;
}
