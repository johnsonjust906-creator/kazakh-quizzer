# Content data model

The data model is intentionally independent of any application framework. It is a contract for the educational corpus, not a commitment to a database or UI.

## Unit

- `id`: stable machine identifier
- `title_kk`: original Kazakh title
- `title_ru`: Russian title
- `source_text_kk`: original or explicitly reconstructed Kazakh text
- `source_text_ru`: Russian translation, when available
- `text_provenance`: `original`, `normalized`, `reconstructed`, or `missing`
- `vocabulary`: vocabulary entries
- `tasks`: individual tasks
- `supplementary_blocks`: reference and complex exercises
- `notes`: source limitations and review notes

## Vocabulary entry

- `id`: stable identifier
- `term_kk`: Kazakh word or phrase
- `translation_ru`: Russian translation
- `definition_kk`: optional Kazakh explanation
- `definition_ru`: optional Russian explanation
- `provenance`: source/normalization notes

## Task

- `id`: stable identifier
- `type`: e.g. `gap_fill`, `multiple_choice`, `true_false`, `listening`, `matching`, `open_response`, `retelling`, `riddle`
- `prompt_kk`: original Kazakh prompt
- `prompt_ru`: Russian translation, when available
- `options`: optional answer options with stable IDs
- `answer`: optional answer key
- `grading_status`: one of `confirmed`, `tentative`, `unknown`, `open`, `needs_review`
- `source_status`: `original`, `normalized`, `reconstructed`, `student_note`, or `unclear`
- `notes`: review/provenance details

## Answer key

An answer key must not be represented by a bare string alone. Use:

- `value`: answer value or option ID
- `status`: grading status
- `accepted_variants`: optional list of confirmed equivalent answers
- `notes`: explanation or provenance

Only `grading_status: "confirmed"` may be used for deterministic automatic grading.

## Initial unit identifiers

1. `robot-dos` — Робот дос / Робот-друг
2. `ake-men-bala` — Әке мен бала / Отец и сын
3. `otbasymnyn-bir-kuni` — Отбасымның бір күні / Один день моей семьи
4. `ananyn-mahabbaty` — Ананың махаббаты / Материнская любовь
5. `ata-ana-zhauapkershiligi` — Ата-ана жауапкершілігі / Ответственность родителей
6. `onegeli-otbasy` — Өнегелі отбасы / Образцовая семья
