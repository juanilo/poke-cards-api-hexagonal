import { Pool } from 'pg';
import { CardFilterDTO, CardSummaryDTO, PaginatedCardsDTO } from '../../../../../application/dtos/card-filter.dto';
import { CreateCardDTO } from '../../../../../application/dtos/create-card.dto';
import { UpdateCardDTO } from '../../../../../application/dtos/update-card.dto';
import { CardRepositoryPort } from '../../../../../application/ports/out/card.repository.port';
import { PokemonCard } from '../../../../../domain/entities/pokemon-card.entity';
import { AbilityType } from '../../../../../domain/value-objects/ability.vo';
import { CardDbRow, CardPersistenceMapper, CardSummaryDbRow } from './card.persistence-mapper';

export class PostgresCardRepository implements CardRepositoryPort {
  constructor(private readonly pool: Pool) {}

  public async findAll(limit: number, page: number, filter: CardFilterDTO): Promise<PaginatedCardsDTO> {
    const conditions: string[] = [];
    const params: unknown[] = [];

    if (filter.name) {
      params.push(`%${filter.name}%`);
      conditions.push(`name ILIKE $${params.length}`);
    }

    if (filter.ability) {
      params.push(JSON.stringify([{ abilities: [{ type: filter.ability }] }]));
      conditions.push(`attacks @> $${params.length}::jsonb`);
    }

    if (filter.type) {
      params.push(filter.type);
      conditions.push(`type ILIKE $${params.length}`);
    }

    const whereClause = conditions.length > 0 ? ` WHERE ${conditions.join(' AND ')}` : '';
    const countQuery = `SELECT COUNT(*)::int AS total FROM cards${whereClause}`;
    const countParams = [...params];

    const offset = (page - 1) * limit;
    params.push(limit, offset);
    const dataQuery = `SELECT * FROM cards${whereClause} ORDER BY id ASC LIMIT $${params.length - 1} OFFSET $${params.length}`;

    const [dataResult, countResult] = await Promise.all([
      this.pool.query<CardDbRow>(dataQuery, params),
      this.pool.query<{ total: number }>(countQuery, countParams),
    ]);

    return {
      cards: dataResult.rows.map(CardPersistenceMapper.toDomain),
      totalCards: countResult.rows[0]?.total ?? 0,
    };
  }

  public async findById(id: string): Promise<PokemonCard | null> {
    const result = await this.pool.query<CardDbRow>('SELECT * FROM cards WHERE id = $1', [id]);
    const row = result.rows[0];
    return row ? CardPersistenceMapper.toDomain(row) : null;
  }

  public async findAllNames(): Promise<CardSummaryDTO[]> {
    const result = await this.pool.query<CardSummaryDbRow>('SELECT id, name, image_url FROM cards ORDER BY id ASC');
    return result.rows.map(CardPersistenceMapper.toSummary);
  }

  public async findByAttackAbility(abilityType: AbilityType): Promise<PokemonCard[]> {
    const abilityJson = JSON.stringify([{ abilities: [{ type: abilityType }] }]);
    const result = await this.pool.query<CardDbRow>('SELECT * FROM cards WHERE attacks @> $1::jsonb', [abilityJson]);
    return result.rows.map(CardPersistenceMapper.toDomain);
  }

  public async create(card: CreateCardDTO): Promise<void> {
    await this.pool.query(
      `INSERT INTO cards (name, type, image_url, hp, attacks, rarity, resistance, weakness)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        card.name,
        card.type,
        card.imageUrl,
        card.hp,
        JSON.stringify(card.attacks),
        card.rarity,
        JSON.stringify(card.resistance),
        JSON.stringify(card.weakness),
      ],
    );
  }

  public async update(id: string, card: UpdateCardDTO): Promise<boolean> {
    const setClauses: string[] = [];
    const params: unknown[] = [];

    const addField = (column: string, value: unknown) => {
      params.push(value);
      setClauses.push(`${column} = $${params.length}`);
    };

    if (card.name !== undefined) addField('name', card.name);
    if (card.type !== undefined) addField('type', card.type);
    if (card.imageUrl !== undefined) addField('image_url', card.imageUrl);
    if (card.hp !== undefined) addField('hp', card.hp);
    if (card.attacks !== undefined) addField('attacks', JSON.stringify(card.attacks));
    if (card.rarity !== undefined) addField('rarity', card.rarity);
    if (card.resistance !== undefined) addField('resistance', JSON.stringify(card.resistance));
    if (card.weakness !== undefined) addField('weakness', JSON.stringify(card.weakness));

    if (setClauses.length === 0) {
      const existing = await this.findById(id);
      return existing !== null;
    }

    params.push(id);
    const query = `UPDATE cards SET ${setClauses.join(', ')} WHERE id = $${params.length}`;
    const result = await this.pool.query(query, params);
    return (result.rowCount ?? 0) > 0;
  }

  public async delete(id: string): Promise<boolean> {
    const result = await this.pool.query('DELETE FROM cards WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }
}
