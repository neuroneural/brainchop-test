interface VoxelModel {
  weights: number[]
  cutoff: number
}
export const learnedLabels: readonly number[]
export const learnedModel: VoxelModel
export const universalModel: VoxelModel
export function learnedShader(
  model: VoxelModel | null,
  channels?: number,
  classes?: number,
  agnostic?: boolean,
): string
export function universalCutoff(aggression?: number): number
export function connected(
  indices: number[],
  graph: Uint32Array,
  marks: number[],
  score: Float32Array,
  cutoff: number,
): number[]
