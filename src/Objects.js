/**
 * 1. Изменение объекта в зависимости от пола
 */
export function personUpdate(data) {
    // Создаем копию, чтобы не мутировать исходный объект (хорошая практика)
    const result = { ...data };

    if (result.gender === 'female') {
        // Удаляем свойство age, если оно есть
        delete result.age;
    } else if (result.gender === 'male') {
        // Добавляем income, если его нет
        if (!('income' in result)) {
            result.income = 100000;
        }
    }

    return result;
}

/**
 * 2. Общий список полей из трех объектов в алфавитном порядке
 */
export function objectFieldsList(obj1, obj2, obj3) {
    // Собираем все ключи из трех объектов в один массив
    const allKeys = [
        ...Object.keys(obj1),
        ...Object.keys(obj2),
        ...Object.keys(obj3),
    ];

    // Убираем дубликаты с помощью Set и сортируем по алфавиту
    return [...new Set(allKeys)].sort();
}

/**
 * 3. Создание массива клонов объекта
 */
export function objectClone(obj, count) {
    const result = [];

    for (let i = 0; i < count; i++) {
        // Глубокое клонирование через JSON (подходит для вложенных объектов без функций)
        const clone = JSON.parse(JSON.stringify(obj));
        // Добавляем id (порядковый номер)
        clone.id = i;
        result.push(clone);
    }

    return result;
}
