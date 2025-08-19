### 1 - Passo: Entenda sobre Clean Architecture

Para entender como funciona Clean Architecture sugiro a leitura do artigo [Clean Architecture: descubra o que é e onde aplicar Arquitetura Limpa](https://zup.com.br/blog/clean-architecture-arquitetura-limpa/), onde traz uma breve explicação sobre o assunto e aborda a versão mais singela tratada/adaptada neste projeto, o qual adaptamos para:

```
main > infrastructure > domain
```

### 2 - Passo: Planejamento de projeto

Nesta etapa é fundamental entender o que é esperado do projeto, trazendo um diagrama claro sobre seu comportamento, designe de API e sua arquitetura de projeto. Para ajudar a compreender a documentação, disponibilizo [este link no Excalidraw](https://excalidraw.com/#json=j5nMy8mZEgzznOBaHxB6g,ugOByz02S3YyWi2uB_4aRg).

### 3 - Passo: Realizar o desenvolvimento

O mínimo pode ser realizado para compreender o que foi proposto e atender o comportamento esperado para o projeto, mas algumas perguntas devem ser levantadas:

#### 3.1. O código está funcional, mas até quando? (Quais suas limitações)

Não existe bala de prata, um código sempre vai quebrar, seja por um motivo X, Y ou Z, proveniente de você, de bibliotecas ou de parceiros. Como desenvolvedor, é seu dever entender as vulnerabilidades e riscos do projeto, dividindo-as entre críticas e aceitaveis. Com isso poderá traçar planos de ação para evita-las.

#### 3.2. O Código está entendível?

Evite bagunça! Tenha sempre em mente que você está desenvolvendo para outro programador realizar manutenção/melhorias, então é essencial que o código esteja claro, fácil de entender e muito bem documentado. Lembre-se, as vezes o óbvio também precisa ser pontuado. Nem tudo que é obvio para você também será óbvio para outra pessoa.

#### 3.3. O código está preparado para evoluir?

Dificilmente um projeto será intocável. Haverá sempre um motivo para realizar mudanças no projeto, seja manutenção de código, atualização de bibliotecas, adição de novas features, mudança de parceiros, a boa e velha correção de bugs, entre outros motivos. Para garantir que seu projeto está preparado é essencial estar atento para evitar sintomas como:

- **Rigidez:** Tendência que um sistema pode ter em resistir a mudanças. Isso configura um sistema difícil de mudar pois cada atualização acaba forçando muitas outras mudanças em outras partes do sistema. (Tenha bastante atenção com acoplamentos)

- **Fragilidade:** Este é um sintoma muito assustador e alarmante. Fragilidade é a tendência que o sistema tem de quebrar de formas inesperadas e inexplicáveis. Dependências ocultas/desconhecidas tornam os sistemas fáceis de quebrar, e as consequ6encias de mudança são imprevisíveis.

- **Negligência:** Cuidado, pois ao negligenciar um cenário de bagunça pode acabar incentivando outras pessoas a propagar a bagunça, a desordem pode aumentar e o software apodrecer com o tempo. Lembre-se, se você trabalha em um ambiente organizado é provavel que continue evitando a bagunça, mas o contrário também pode ser verdade. A bagunça não é sua? NÃO TEM PROBLEMA. Use e abuse do pricípio do escoteiro "_Ao sair, deixe sempre um lugar melhor do que quando o encontrou_".

## Anotações sobre DDD

- A entidade deve ser pura, sem nenhuma influência de framework.
