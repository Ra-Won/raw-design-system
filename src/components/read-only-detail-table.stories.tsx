import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  ReadOnlyColumnTable,
  ReadOnlyDetailRow,
  ReadOnlyDetailTable,
} from "./read-only-detail-table";
import { Badge } from "./badge";
import { Card, CardContent, CardHeader, CardTitle } from "./card";

const meta: Meta<typeof ReadOnlyDetailTable> = {
  title: "L1/ReadOnlyDetailTable",
  component: ReadOnlyDetailTable,
  tags: ["autodocs"],
  argTypes: {
    density: { control: "select", options: ["default", "compact"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Aligned key/value detail table for panels. Use density=compact for dense layouts. ReadOnlyColumnTable is for multi-column lists.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ReadOnlyDetailTable>;

export const Default: Story = {
  args: { density: "default" },
  render: (args) => (
    <Card className="max-w-lg" padded={false}>
      <CardHeader className="p-section pb-0">
        <CardTitle>Project</CardTitle>
      </CardHeader>
      <CardContent className="p-section pt-stack-sm">
        <ReadOnlyDetailTable {...args}>
          <ReadOnlyDetailRow label="Status">
            <Badge variant="success" size="sm">
              Active
            </Badge>
          </ReadOnlyDetailRow>
          <ReadOnlyDetailRow label="Project ID" mono>
            prj_01HQW
          </ReadOnlyDetailRow>
          <ReadOnlyDetailRow label="Created">22 Jul 2026, 14:02</ReadOnlyDetailRow>
          <ReadOnlyDetailRow label="Description">
            Staged launch for the spring release.
          </ReadOnlyDetailRow>
        </ReadOnlyDetailTable>
      </CardContent>
    </Card>
  ),
};

export const Compact: Story = {
  args: { density: "compact" },
  render: (args) => (
    <div className="max-w-lg">
      <ReadOnlyDetailTable {...args}>
        <ReadOnlyDetailRow label="Job ID" mono>
          job_88af
        </ReadOnlyDetailRow>
        <ReadOnlyDetailRow label="Status">Queued</ReadOnlyDetailRow>
        <ReadOnlyDetailRow label="Targets">1,240</ReadOnlyDetailRow>
      </ReadOnlyDetailTable>
    </div>
  ),
};

export const ColumnTable: Story = {
  render: () => (
    <div className="max-w-2xl">
      <ReadOnlyColumnTable
        aria-label="Items"
        headers={[
          { key: "id", label: "Item ID", cellClassName: "font-mono text-xs" },
          { key: "name", label: "Name" },
          { key: "status", label: "Status" },
        ]}
        rows={[
          { id: "itm_01", name: "Item A", status: "Online" },
          { id: "itm_02", name: "Item B", status: "Offline" },
          { id: "itm_03", name: "Item C", status: "Online" },
        ]}
      />
    </div>
  ),
};
