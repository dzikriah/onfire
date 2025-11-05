import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IScenario extends Document {
  title: string;
  description: string;
  culture: string;
  creatorId: mongoose.Types.ObjectId;
  createdAt: Date;
}

const ScenarioSchema: Schema<IScenario> = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    culture: {
      type: String,
      required: true,
    },
    creatorId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Scenario: Model<IScenario> = mongoose.models.Scenario || mongoose.model<IScenario>('Scenario', ScenarioSchema);

export default Scenario;