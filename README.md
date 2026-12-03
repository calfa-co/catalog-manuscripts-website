# Armenian Manuscript Catalogues

A digital edition of the printed catalogues of Armenian manuscripts of Jerusalem, Vienna and Venice, published by [Calfa](https://calfa.fr) at **https://catalogs.calfa.fr**.

The catalogues were machine-read (OCR and vision-language models developed by Calfa) and turned into structured records. Each record can be compared with the scan of the printed catalogue page, and errors can be corrected field by field.

## Data

The records of each collection are published in their own repository:

| Collection | Record IDs | Repository |
|---|---|---|
| Armenian Patriarchate of Jerusalem | `J` | [calfa-co/catalog-manuscripts-jerusalem](https://github.com/calfa-co/catalog-manuscripts-jerusalem) |
| Mekhitarist Congregation of Vienna | `W` | [calfa-co/catalog-manuscripts-vienna](https://github.com/calfa-co/catalog-manuscripts-vienna) |
| Mekhitarist Congregation of Venice | `V` | [calfa-co/catalog-manuscripts-venice](https://github.com/calfa-co/catalog-manuscripts-venice) |

Corrections are collected as GitHub issues on the data repository of the collection concerned. A workflow turns each one into a pull request for an editor to review.

## Use with an AI assistant

Ask the catalogues in your own words from any AI assistant that accepts MCP connectors, such as Claude or Vibe.

1. In the settings of the assistant, add a custom connector with this address:

   ```
   https://catalogs-mcp.calfa.fr/mcp
   ```

2. Ask your question, in any language. For example:

   > At San Lazzaro, are more manuscripts written in բոլորգիր or in նոտրգիր?

No account is needed, and nothing can be changed. Assistants make mistakes: check the records they cite.

## Licence

The data are released under the [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) licence.
