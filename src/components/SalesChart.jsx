import React from "react";
import { LineChart } from "@mui/x-charts";

const formatCurrency = (value) =>
  `GH₵ ${Number(value || 0).toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function SalesChart({props}) {

  const sales = React.useMemo(
    () =>
      Array.isArray(props)
        ? props
        : (props?.sales ?? props?.data ?? []),
    [props],
  );

  const { dataset, series } = React.useMemo(() => {
    const MONTHS = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const yearlySales = {};
    sales.forEach((sale) => {
      const saledDate = new Date(sale.saleDate ?? sale.createdAt);
      if (Number.isNaN(saledDate.getTime())) return;
      const year = saledDate.getFullYear();
      const month = saledDate.getMonth();

      const amount = Number(
        sale.total_amount ?? sale.totalamount ?? sale.totalAmount ?? 0,
      );
      if (!Number.isFinite(amount)) return;
      if (!yearlySales[year]) {
        yearlySales[year] = Array(12).fill(0);
      }
      yearlySales[year][month] += amount;
    });

    const years = Object.keys(yearlySales).sort(
      (a, b) => Number(a) - Number(b),
    );
    const chartDataset = MONTHS.map((month, index) => {
      const row = { month };

      years.forEach((year) => {
        row[`sales_${year}`] = Number(yearlySales[year][index].toFixed(2));
      });

      return row;
    });

    const chartSeries = years.map((year) => ({
      dataKey: `sales_${year}`,
      label: `Sales ${year}`,
      curve: "smooth",
      showMark: true,
      valueFormatter: (value) => formatCurrency(value),
    }));

    return {
      dataset: chartDataset,
      series: chartSeries,
    };
  }, [sales]);

  if (!sales.length) {
    return (
      <div className="flex h-87.5 items-center justify-center text-sm text-gray-500">
        No sales records available.
      </div>
    );
  }
  

  return (
    <div className="w-full">
      <LineChart
        dataset={dataset}
        height={380}
        xAxis={[
          {
            scaleType: "band",
            dataKey: "month",
            label: "Months",
          },
        ]}
        yAxis={[
          {
            valueFormatter: (value) =>
              `${Number(value).toLocaleString("en-GH")}`,
          },
        ]}
        series={series}
        grid={{ horizontal: true }}
        margin={{
          left: 85,
          right: 30,
          top: 30,
          bottom: 50,
        }}
        sx={{
          "& .MuiChartsLegend-root": {
            padding: "10px",
          },
          "& .MuiChartsAxis-tickLabel": {
            fontSize: 12,
          },
        }}
      />
    </div>
  );
}