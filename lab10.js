// $(document).ready — код внутри выполнится, когда HTML-страница загрузится
$(document).ready(function () {

    // ==========================================
    // ЗАДАНИЕ 1. Основы селекторов и манипуляций
    // ==========================================
    $('#changeBtn').click(function () {

        // 1. Меняем текст заголовка страницы
        $('#pageTitle').text('Список дел обновлён!');

        // 3. Добавляем в конец списка новый пункт
        $('#todoList').append('<li>Изучить jQuery</li>');

        // 2. Красим чётные элементы в серый, нечётные — в белый
        //    (делаем после добавления, чтобы новый пункт тоже покрасился)
        $('#todoList li:nth-child(even)').css('background-color', 'gray');
        $('#todoList li:nth-child(odd)').css('background-color', 'white');
    });


    // ==========================================
    // ЗАДАНИЕ 2. События и формы
    // ==========================================

    // Проверка: при потере фокуса (blur) пустое поле «Имя» подсвечиваем красным
    $('#userName').blur(function () {
        if ($(this).val().trim() === '') {
            $(this).addClass('error');      // красная рамка
        } else {
            $(this).removeClass('error');   // убираем рамку, если поле заполнено
        }
    });

    // Нажатие «Отправить» — показываем приветствие без перезагрузки страницы
    $('#myForm').submit(function (event) {
        event.preventDefault();             // отменяем стандартную отправку формы

        const name = $('#userName').val().trim();

        if (name === '') {
            $('#userName').addClass('error');
            $('#greeting').text('');
        } else {
            $('#userName').removeClass('error');
            $('#greeting').text('Привет, ' + name + '!');
        }
    });

});
