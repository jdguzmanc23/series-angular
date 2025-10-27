import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie.model';
import { SeriesService } from '../series.service';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.component.html',
  styleUrls: ['./series-list.component.css']
})
export class SeriesListComponent implements OnInit {

  series: Serie[] = [];
  avgSeasons = 0;

  selected?: Serie;

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe(data => {
      this.series = data;
      this.avgSeasons = this.calcAverage(this.series);
      this.selected = this.series[0];
    });
  }

  private calcAverage(arr: Serie[]): number {
    if (arr.length === 0) return 0;
    const sum = arr.reduce((acc, s) => acc + s.seasons, 0);
    return +(sum / arr.length).toFixed(2);
  }

  pick(s: Serie) {
    this.selected = s;
  }
}
