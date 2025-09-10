# React + TypeScript + Vite

Esse é um projeto de uma aplicação de Lista de Tarefas (To-Do List). Para o ambiente de desenvolvimento, foi utilizado o Vite, o uso de TypeScript para a tipagem estatica.

É um aplicação simples que permite a gerencia de tarefas. Suas funcionalidades:
- Adicionar tarefa: Um campo de texto permite ao usuario digitar uma nova tarefa e adicioná-la à lista;
- Listar Tarefas: Toda tarefa adicionada é imediatamente exibidas em uma lista;
- Marca como concluída: Essa ação resulta em uma alteração visual, onde o texto da tarefa fica riscado.

Nesse projeto, os dados não são persistidos. Ao atualizar a página, a lista de tarefas volta ao estado inicial.

As tecnologias utilizadas:
- Vite: Utilizado como ferramenta de construção e servidor de desenvolvimento local;
- React: A biblioteca principal para a construção da interface;
- TypeScript: Adicionado para a tipagem estática do código;
- Material-UI (MUI): Biblioteca de componentes de UI, oferecendo componentes prontos.

Estrutura dos componentes:
- App.tsx: É o componente principal que serve como o "cérebro" da aplicação:
Gerenciar o estado da lista de tarefas.
Conter as funções de lógica de negócio (adicionar, marcar/desmarcar).
Renderizar os componentes filhos e passar o estado e as funções para eles via props.

- TaskForm.tsx: Este componente renderiza o formulário para adicionar uma nova tarefa (o campo de texto e o botão "Adicionar"):
Capturar a entrada do usuário.
Recebe a função onAddTarefa do App.tsx via props e a executa quando o formulário é enviado, passando o texto da nova tarefa como argumento.

- TaskList.tsx: Responsável por renderizar a lista de tarefas:
Receber o array de tarefas e iterar sobre ele, renderizando um componente TaskItem para cada tarefa.

- TaskItem.tsx: Representa uma única tarefa na lista.
Exibir o texto da tarefa, e o checkbox para marcar como concluída.

Gereciamento de estado (UseStates):
- Estado da Lista de Tarefas (em App.tsx):

TypeScript
// Em App.tsx
const [tasks, setTasks] = useState<Task[]>([]);
tasks: É a variável que contém a lista de tarefas e é usada para renderizar os componentes na tela.
setTasks: É a função usada para atualizar a lista, seja adicionando uma nova tarefa, alterando o status de uma existente ou removendo uma tarefa.

- Estado do Campo de Texto (em TaskForm.tsx):

TypeScript
// Em TaskForm.tsx
const [text, setText] = useState('');
text: Armazena o texto atual que o usuário está digitando no TextField.
setText: Atualiza esse estado a cada mudança no campo de texto.

Tipagem com TypeScript:
A principal estrutura de dados é a de uma tarefa, que foi definida através de uma interface.

- Interface da Tarefa (em src/types.ts):

TypeScript:
export interface Task {
  id: number;
  text: string;
  completed: boolean;
}
id: Um número único para identificar a tarefa, gerado a partir de Date.now().
text: O conteúdo da tarefa, fornecido pelo usuário.
completed: Um valor booleano que indica se a tarefa foi concluída ou não.

Efeitos Colaterais (useEffect): Nesse projeto não foi utilizado o Hook useEffect. As atuaçizações de estado e a renderização da UI, são diretamente ligadas a eventos como cliques em botões e digitação em campos de texto.
# To-Do-List
