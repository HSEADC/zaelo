Библиотека компонентов медиа о привычках. Каждый компонент имеет префикс по уровню атомарности:

- `Q_` — кварк (нефункциональный элемент)
- `A_` — атом (функциональный элемент)
- `M_` — молекула (группировка атомов)
- `C_` — коллекция (группировка одинаковых элементов)
- `W_` — обертка (набор элементов, связанных композиционно)
- `O_` — организм (крупные функциональные блоки)
- `SO_` — суперорганизм (тело)

| Название в Фигме       | Класс в коде        | Что это                                                 | Состояния                        | Где используется                                       |
| ---------------------- | ------------------- | ------------------------------------------------------- | -------------------------------- | ------------------------------------------------------ |
| -                      | `Q_ButtonArrow`     | Декоративная стрелка «→»                                | —                                | Маленькая кнопка (`A_ButtonSmall`)                     |
| Logo                   | `A_Logo`            | Векторный логотип, без состояний                        | —                                | Шапка (`O_Header`)                                     |
| Navigation/Item        | `A_NavItem`         | Пункт основного меню                                    | default, hover, active           | Навигация (`C_Nav`)                                    |
| Button/Small           | `A_ButtonSubscribe` | Кнопки маленького размера                               | default, hover, active, disabled | Шапка (`O_Header`)                                     |
| Button/Primary         | `A_ButtonPrimary`   | Главная кнопка. hover → blue, pressed → blue-dark       | default, hover, active, disabled | Hero (`M_HeroAction`), форма подписки, тест (`O_Test`) |
| Button/Secondary       | `A_ButtonSecondary` | Кнопка с обводкой                                       | default, hover, active, disabled | Hero (`M_HeroAction`)                                  |
| -                      | `A_SectionLabel`    | Крупный заголовок секции                                | —                                | `O_Section`                                            |
| Filter/Item            | `A_FilterItem`      | Категории привычек                                      | default, hover, active           | Панель фильтров (`C_FilterBar`)                        |
| Обложка                | `A_CardMedia`       | Контейнер с картинкой                                   | —                                | Широкая карточка (`M_CardArticleWide`)                 |
| Tag/Item               | `A_TagArticle`      | Категория, формат, время чтения; скоро                  | —                                | Список тегов (`C_TagList`)                             |
| -                      | `A_CardTitle`       | Заголовок карточки                                      | —                                | Карточки статей, форматы, форма                        |
| Tag/Item               | `A_TagStatus`       | Метка «скоро» в карточке                                | —                                | Карточка «скоро» (`M_CardUpcoming`)                    |
| -                      | `A_UpcomingTitle`   | Заголовок карточки-заглушки                             | —                                | Карточка «скоро» (`M_CardUpcoming`)                    |
| Button/Reminder        | `A_ButtonReminder`  | Напоминание о выходе материала                          | default, hover                   | Карточка «скоро» (`M_CardUpcoming`)                    |
| Превью                 | `A_CardPreview`     | Контейнер с картинкой                                   | —                                | Карточка формата (`M_CardFormat`)                      |
| -                      | `A_CardText`        | Текст описания                                          | —                                | Карточка формата (`M_CardArticle`)                     |
| -                      | `A_TestLabel`       | Заголовок секции теста                                  | —                                | Секция теста (`O_Test`)                                |
| -                      | `A_FormTitle`       | Заголовок формы подписки                                | —                                | Форма в футере (`O_FooterForm`)                        |
| -                      | `A_FormText`        | Подпись к форме                                         | —                                | Форма в футере (`O_FooterForm`)                        |
| Input                  | `A_InputEmail`      | Input для e-mail                                        | default, focus                   | Форма подписки (`M_SubscribeForm`)                     |
| Text/footer-link       | `A_Footer-link`     | Ссылка в футере                                         | default, hover                   | Навигация футера (`C_FooterNav`)                       |
| Chip/Credit            | `A_ChipCredit`      | Имена авторов в подвале сайта                           | —                                | Чип (`C_Chip`)                                         |
| HeroIntro              | `M_HeroIntro`       | Описание медиа и две кнопки первого экрана              | —                                | Hero (`O_Hero`)                                        |
| ButtonSet              | `M_HeroAction`      | Контейнер с кнопками                                    | —                                | Hero (`O_Hero`), футер                                 |
| Card/ArticleWide       | `M_CardArticleWide` | Большая карточка со статьей                             | —                                | Сетка статей (`O_ArticleGrid`)                         |
| CardUpcoming           | `M_CardUpcoming`    | Карточка ненаписанной статьи                            | —                                | Сетка статей (`O_ArticleGrid`)                         |
| Card/Format            | `M_CardFormat`      | Карточки «как мы рассказываем»                          | —                                | Сетка форматов (`O_FormatGrid`)                        |
| Wrapper/FormatText     | `M_CardArticle`     | Заголовок и текст формата                               | —                                | `M_CardFormat`, `M_CardArticleWide`                    |
| Form/Subscribe         | `M_SubscribeForm`   | Инпут и кнопка                                          | —                                | Футер (`O_FooterForm`)                                 |
| Navigation/Header      | `C_Nav`             | Горизонтальное меню в шапке                             | —                                | Шапка (`O_Header`)                                     |
| Filter/Bar             | `C_FilterBar`       | Фильтр материалов по привычке                           | —                                | `O_Section` («что прилипло»)                           |
| Tag/List               | `C_TagList`         | Категория, формат, время чтения; скоро                  | —                                | Широкая карточка (`M_CardArticleWide`)                 |
| -                      | `C_Chip`            | Имена авторов                                           | —                                | Низ футера (`W_FooterBottom`)                          |
| -                      | `C_FooterNav`       | Вертикальное меню в подвале сайта                       | —                                | Колонка футера (`W_FooterColumn`)                      |
| Wrappers/CardContent   | `W_CardContent`     | Контейнер для TitleTag и кнопки                         | —                                | Широкая карточка (`M_CardArticleWide`)                 |
| -                      | `W_UpcomingContent` | Обёртка заголовка и кнопки                              | —                                | Карточка «скоро» (`M_CardUpcoming`)                    |
| -                      | `W_FooterTop`       | Обёртка формы и колонки                                 | —                                | Футер (`O_Footer`)                                     |
| Wrappers/FooterColumn  | `W_FooterColumn`    | Соцсети и навигация в футере                            | —                                | Футер (`O_Footer`)                                     |
| -                      | `W_FooterBottom`    | Логотип и авторы                                        | —                                | Футер (`O_Footer`)                                     |
| Header                 | `O_Header`          | Знак, меню и кнопка подписки                            | —                                | Шапка                                                  |
| Hero                   | `O_Hero`            | Первый экран с шапкой, изображением и позиционированием | —                                | Главная                                                |
| Section                | `O_Section`         | Секция контента                                         | —                                | Главная, внутренние страницы                           |
| ArticleGrid            | `O_ArticleGrid`     | Сетка карточек статей                                   | —                                | `O_Section` («что прилипло»)                           |
| Collections/FormatGrid | `O_FormatGrid`      | Ряд карточек раздела «как мы рассказываем»              | —                                | `O_Section` («как мы рассказываем»)                    |
| Test                   | `O_Test`            | Блок с тестом                                           | —                                | Главная                                                |
| Footer                 | `O_Footer`          | Футер                                                   | —                                | Все страницы                                           |
| -                      | `O_FooterForm`      | Блок формы подписки                                     | —                                | Футер (`O_Footer`)                                     |
| -                      | `SO_index`          | Тело страницы                                           | —                                | `<body>`                                               |
