import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';


@Component({
  selector: 'app-serie-list', standalone: false,
  templateUrl: './serie-list.component.html',
  styleUrl: './serie-list.component.css',
})
export class SerieListComponent  implements OnInit{
  series: Serie[] = [];
  avgSeasons = 0;

  selected: Serie | null = null;

  constructor(private serieService: SerieService) {}
   getSeriesList(){
    (this.serieService as any).getSeries().subscribe((series: Serie[]) => {
        series = series;
      });
        
      }
  ngOnInit(): void {
  this.serieService.getSeries().subscribe({
    next: d => {
      console.log('series cargadas:', d);   // <-- debe imprimir 3 elementos
      this.series = d;
      this.avgSeasons = this.computeAverage(d);
    },
    error: e => console.error(e)
  });
}

  private computeAverage(list: Serie[]): number {
    const total = list.reduce((acc, s) => acc + (s.seasons ?? 0), 0);
    return list.length ? Number((total / list.length).toFixed(2)) : 0;
  }
  
}