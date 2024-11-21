# API личного кабинета ПИК-Комфорт

API личного кабинета позволяет добавить в приложение работу с заявками. Житель выбирает лицевой счёт, описывает проблему, прикладывает фотографии и общается с управляющей компанией. Когда работа закончена, он может её оценить.

**[Открыть руководство](https://pik-comfort.github.io/api-docs/)** · [Справочник методов](https://pik-comfort.github.io/api-docs/reference.html) · [Спецификация OpenAPI 3.1](https://pik-comfort.github.io/api-docs/openapi.yaml)

## Использование API

ПИК-Комфорт разрешает разработчикам использовать описанные методы API в своих приложениях. Действуйте с согласия жителя, в пределах его прав и с соблюдением пользовательского соглашения.

## С чего начать

У лифта на третьем этаже погас свет. В [руководстве](https://pik-comfort.github.io/api-docs/) этот пример разобран по шагам, от входа в личный кабинет до оценки ремонта.

1. [Узнайте, как житель может войти](https://pik-comfort.github.io/api-docs/reference.html#getLoginMethod) в личный кабинет. После входа [проверьте, принял ли он соглашение](https://pik-comfort.github.io/api-docs/reference.html#getUserAgreement).
2. [Получите список счетов](https://pik-comfort.github.io/api-docs/reference.html#getDashboard) и помогите жителю [выбрать категорию заявки](https://pik-comfort.github.io/api-docs/reference.html#listClassifiers).
3. [Загрузите фотографии](https://pik-comfort.github.io/api-docs/reference.html#uploadAttachment) и [создайте заявку](https://pik-comfort.github.io/api-docs/reference.html#createTicket).
4. [Покажите ход работ](https://pik-comfort.github.io/api-docs/reference.html#listTicketStatuses). После закрытия заявки [предложите жителю оценить результат](https://pik-comfort.github.io/api-docs/reference.html#submitTicketRating).

Все данные в примерах вымышлены. При подготовке запроса замените обозначения в двойных фигурных скобках своими значениями. Не публикуйте номера телефонов и лицевых счетов, пароли, коды из СМС, токены и ссылки на вложения.

Версия документации **0.1.0**. В файле [`openapi.yaml`](openapi.yaml) описаны все 23 метода.
