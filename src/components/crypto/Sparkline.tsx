import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import * as shape from 'd3-shape';

interface SparklineProps {
  data: number[];
  width: number;
  height: number;
  color: string;
}

const Sparkline: React.FC<SparklineProps> = ({ data, width, height, color }) => {
  if (!data || data.length === 0) {
    return null;
  }

  // Find min and max values for normalization
  const minValue = Math.min(...data);
  const maxValue = Math.max(...data);
  const range = maxValue - minValue;

  // Normalize data points to fit within the height
  const normalizedData = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - ((value - minValue) / range) * height;
    return [x, y] as [number, number];
  });

  // Create the line path
  const lineGenerator = shape
    .line()
    .x(d => d[0])
    .y(d => d[1])
    .curve(shape.curveMonotoneX);

  const linePath = lineGenerator(normalizedData as any);

  return (
    <View style={{ width, height }}>
      <Svg width={width} height={height}>
        <Path
          d={linePath || ''}
          stroke={color}
          strokeWidth={1.5}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
};

export default Sparkline;
