import './style.css';

// 📌 Milestone 1
// Crea un type alias Person per rappresentare una persona generica.
// Il tipo deve includere:
// - id: numero identificativo, non modificabile
// - name: nome completo, stringa non modificabile
// - birth_year: anno di nascita, numero
// - death_year: anno di morte, numero opzionale
// - biography: breve biografia, stringa
// - image: URL dell'immagine, stringa



type Person = {
  
  readonly id: number;
  readonly name: string;
  birth_year: number;
  death_year?: number;
  biography: string;
  image: string;
};

// 📌 Milestone 2
// Crea un type alias Actress che, oltre a tutte le proprietà di Person,
// aggiunge:
// - most_famous_movies: una tuple di 3 stringhe
// - awards: una stringa
// - nationality: una stringa tra un insieme definito di valori
// Nazionalità accettate: American, British, Australian, Israeli-American,
// South African, French, Indian, Israeli, Spanish, South Korean, Chinese.


type Nationality =
  | 'American'
  | 'British'
  | 'Australian'
  | 'Israeli-American'
  | 'South African'
  | 'French'
  | 'Indian'
  | 'Israeli'
  | 'Spanish'
  | 'South Korean'
  | 'Chinese';

type Actress = Person & {
  most_famous_movies: [string, string, string];
  awards: string;
  nationality: Nationality;
};



// 📌 Milestone 3
// Crea una funzione getActress che, dato un id, effettua una chiamata a:
// GET /actresses/:id
// La funzione deve restituire l'oggetto Actress, se esiste,
// oppure null se non trovato.
// Utilizza un type guard chiamato isActress per assicurarti che
// la struttura del dato ricevuto sia corretta.


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3333';

const nationalities: readonly Nationality[] = [
  'American',
  'British',
  'Australian',
  'Israeli-American',
  'South African',
  'French',
  'Indian',
  'Israeli',
  'Spanish',
  'South Korean',
  'Chinese',
];

function isNationality(value: unknown): value is Nationality {
  return typeof value === 'string' && nationalities.includes(value as Nationality);
}

export function isActress(dati: unknown): dati is Actress {
  if (typeof dati !== 'object' || dati === null) {
    return false;
  }

  return (
    'id' in dati &&
    typeof dati.id === 'number' &&
    'name' in dati &&
    typeof dati.name === 'string' &&
    'birth_year' in dati &&
    typeof dati.birth_year === 'number' &&
    (!('death_year' in dati) || typeof dati.death_year === 'number') &&
    'biography' in dati &&
    typeof dati.biography === 'string' &&
    'image' in dati &&
    typeof dati.image === 'string' &&
    'most_famous_movies' in dati &&
    dati.most_famous_movies instanceof Array &&
    dati.most_famous_movies.length === 3 &&
    dati.most_famous_movies.every((movie) => typeof movie === 'string') &&
    'awards' in dati &&
    typeof dati.awards === 'string' &&
    'nationality' in dati &&
    isNationality(dati.nationality)
  );
}

export async function getActress(id: number): Promise<Actress | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/actresses/${id}`);

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`);
    }

    const dati: unknown = await response.json();

    if (!isActress(dati)) {
      throw new Error('Formato dei dati non valido');
    }

    return dati;
  } catch (error) {
    if (error instanceof Error) {
      console.error("Errore durante il recupero dell'attrice:", error);
    } else {
      console.error('Errore sconosciuto:', error);
    }

    return null;
  }
}



// 📌 Milestone 4
// Crea una funzione getAllActresses che chiama:
// GET /actresses
// La funzione deve restituire un array di oggetti Actress.
// Può essere anche un array vuoto.


export async function getAllActresses(): Promise<Actress[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/actresses`);

    if (!response.ok) {
      throw new Error(`Errore HTTP ${response.status}: ${response.statusText}`);
    }

    const dati: unknown = await response.json();

    if (!(dati instanceof Array)) {
      throw new Error('Formato dei dati non valido: non è un array!');
    }

    const attriciValide = dati.filter(isActress);

    return attriciValide;
  } catch (error) {
    if (error instanceof Error) {
      console.error('Errore durante il recupero delle attrici:', error);
    } else {
      console.error('Errore sconosciuto:', error);
    }

    return [];
  }
}

// 📌 Milestone 5
// Crea una funzione getActresses che riceve un array di numeri,
// gli id delle attrici.
// Per ogni id nell'array, usa la funzione getActress creata
// nella Milestone 3 per recuperare l'attrice corrispondente.
// L'obiettivo è ottenere una lista di risultati in parallelo,
// quindi usa Promise.all.
// La funzione deve restituire un array contenente elementi di tipo
// Actress oppure null, se l'attrice non è stata trovata.


export async function getActresses(ids: number[]): Promise<(Actress | null)[]> {
  try {
    const promises = ids.map((id) => getActress(id));
    const actresses = await Promise.all(promises);

    return actresses;
  } catch (error) {
    if (error instanceof Error) {
      console.error('Errore durante il recupero delle attrici:', error);
    } else {
      console.error('Errore sconosciuto:', error);
    }

    return [];
  }
}




const app = document.querySelector<HTMLDivElement>('#app');

if (app) {
  app.innerHTML = `
    <main class="app-shell">
      
    </main>
  `;
}
