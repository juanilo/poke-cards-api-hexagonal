export interface BattleResultProps {
  card: string;
  attackTo: string;
  originalAttack: number;
  attackModified: number;
  succeed: boolean;
}

export class BattleResult {
  public readonly card: string;
  public readonly attackTo: string;
  public readonly originalAttack: number;
  public readonly attackModified: number;
  public readonly succeed: boolean;

  constructor(props: BattleResultProps) {
    this.card = props.card;
    this.attackTo = props.attackTo;
    this.originalAttack = props.originalAttack;
    this.attackModified = props.attackModified;
    this.succeed = props.succeed;
  }
}
