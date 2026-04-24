import { Card, CardBody, CardHeader, Divider, Grid, H1, H2, Stack, Stat, Table, Text, useHostTheme } from "cursor/canvas";

function Node({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const theme = useHostTheme();
  return (
    <div
      style={{
        border: `1px solid ${theme.border.default}`,
        borderRadius: 10,
        padding: 12,
        background: theme.surface.raised,
      }}
    >
      <Text weight="semibold">{title}</Text>
      <Text tone="secondary" size="small">
        {subtitle}
      </Text>
    </div>
  );
}

export default function HousePricePipelineDiagram() {
  const theme = useHostTheme();

  return (
    <Stack gap={20}>
      <H1>House Price Prediction - Codebase Diagram</H1>
      <Text tone="secondary">
        Architecture view of the notebook workflow in <code>house_price_prediction.ipynb</code>.
      </Text>

      <Grid columns={4} gap={12}>
        <Stat value="1" label="Notebook" />
        <Stat value="8" label="Workflow steps" />
        <Stat value="8" label="Input features" />
        <Stat value="4" label="Core metrics" />
      </Grid>

      <Card>
        <CardHeader title="Pipeline Diagram" />
        <CardBody>
          <Stack gap={8}>
            <Node title="Data Source" subtitle="sklearn.fetch_california_housing()" />
            <Text tone="secondary">↓</Text>
            <Node title="DataFrame Build" subtitle="Feature matrix + MedHouseVal target" />
            <Text tone="secondary">↓</Text>
            <Node title="EDA Layer" subtitle="Distributions, correlation heatmap, scatter plots" />
            <Text tone="secondary">↓</Text>
            <Node title="Preprocessing" subtitle="train_test_split + StandardScaler" />
            <Text tone="secondary">↓</Text>
            <Node title="Model" subtitle="LinearRegression.fit(X_train_scaled, y_train)" />
            <Text tone="secondary">↓</Text>
            <Node title="Inference" subtitle="predict(X_test_scaled), predict(X_train_scaled)" />
            <Text tone="secondary">↓</Text>
            <Node title="Evaluation" subtitle="MAE, MSE, RMSE, R2 + residual analysis" />
            <Text tone="secondary">↓</Text>
            <Node title="Outputs" subtitle="Plots + summary table + conclusion" />
          </Stack>
        </CardBody>
      </Card>

      <Divider />

      <H2>Module-to-Responsibility Map</H2>
      <Table
        headers={["Layer", "Primary code", "Output"]}
        rows={[
          ["Data Loading", "fetch_california_housing()", "DataFrame with 8 features + target"],
          ["EDA", "sns.histplot, heatmap, scatter", "Distribution and relationship visuals"],
          ["Preparation", "train_test_split, StandardScaler", "Scaled train/test sets"],
          ["Training", "LinearRegression().fit(...)", "Trained regression model"],
          ["Evaluation", "mean_absolute_error, mean_squared_error, r2_score", "MAE, MSE, RMSE, R2"],
          ["Diagnostics", "residuals, coefficient plots", "Error behavior and feature effect view"],
        ]}
      />

      <Card>
        <CardHeader title="Data Flow Notes" />
        <CardBody>
          <Text>
            The notebook is a single-file sequential pipeline. Each step depends on variables produced by the previous
            step, so execution order is important (Run All).
          </Text>
          <Text tone="secondary" size="small">
            Theme token check: all colors and surfaces are host-provided; no hardcoded palette used.
          </Text>
        </CardBody>
      </Card>
    </Stack>
  );
}
